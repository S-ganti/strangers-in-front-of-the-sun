// Offline light for places too big and too tangled to unwrap. A multithreaded path tracer that stands at every point of a
// 3D grid, looks in all directions, and writes down how much light arrives and from where (first-order spherical harmonics).
// The page interpolates between those points. Direct sun on the visible surface is left out: the page draws that, with shadows.
//   probes <scene.bin> <out.bin> <rays per probe>
#include <algorithm>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <thread>
#include <vector>
using namespace std;
struct V { float x = 0, y = 0, z = 0; float operator[](int i) const { return i == 0 ? x : i == 1 ? y : z; } };
static inline V operator+(V a, V b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
static inline V operator-(V a, V b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
static inline V operator*(V a, float s) { return {a.x * s, a.y * s, a.z * s}; }
static inline V operator*(V a, V b) { return {a.x * b.x, a.y * b.y, a.z * b.z}; }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V cross(V a, V b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static inline V norm(V a) { return a * (1 / sqrtf(max(dot(a, a), 1e-20f))); }
static inline V vmin(V a, V b) { return {min(a.x, b.x), min(a.y, b.y), min(a.z, b.z)}; }
static inline V vmax(V a, V b) { return {max(a.x, b.x), max(a.y, b.y), max(a.z, b.z)}; }
static inline float mx(V a) { return max(a.x, max(a.y, a.z)); }
static inline float area(V lo, V hi) { V d = hi - lo; return d.x < 0 ? 0 : d.x * d.y + d.y * d.z + d.z * d.x; }
struct Tri { V a, e1, e2; }; struct Mat { V col, emit; };
struct Node { V lo; int left; V hi; int count; };
struct Rng { uint64_t s; float f() { s = s * 6364136223846793005ull + 1442695040888963407ull; uint32_t x = uint32_t(((s >> 18) ^ s) >> 27), r = s >> 59; x = (x >> r) | (x << ((32 - r) & 31)); return (x >> 8) * 0x1p-24f; } };
static vector<Tri> T; static vector<Mat> M; static vector<Node> N; static vector<int> ix; static vector<V> lo_, hi_, ce;
static V top, hor, glow, low, sunD, sunC;

static void build(int node, int b, int e) {
  const V big{1e30f, 1e30f, 1e30f}, neg{-1e30f, -1e30f, -1e30f}; V lo = big, hi = neg, cl = big, ch = neg;
  for (int i = b; i < e; i++) { int t = ix[i]; lo = vmin(lo, lo_[t]); hi = vmax(hi, hi_[t]); cl = vmin(cl, ce[t]); ch = vmax(ch, ce[t]); }
  N[node] = {lo, b, hi, e - b}; if (e - b <= 3) return;
  float best = area(lo, hi) * (e - b); int ax = -1, cut = 0; constexpr int K = 16;
  for (int a = 0; a < 3; a++) {
    float l = cl[a], w = ch[a] - l; if (w < 1e-6f) continue; V A[K], B[K]; int c[K] = {}; for (int k = 0; k < K; k++) { A[k] = big; B[k] = neg; }
    for (int i = b; i < e; i++) { int t = ix[i], k = min(K - 1, int((ce[t][a] - l) / w * K)); c[k]++; A[k] = vmin(A[k], lo_[t]); B[k] = vmax(B[k], hi_[t]); }
    float R[K]; V x = big, y = neg; int n = 0; for (int k = K - 1; k > 0; k--) { x = vmin(x, A[k]); y = vmax(y, B[k]); n += c[k]; R[k] = n ? area(x, y) * n : 0; }
    x = big; y = neg; n = 0; for (int k = 0; k < K - 1; k++) { x = vmin(x, A[k]); y = vmax(y, B[k]); n += c[k]; if (!n || n == e - b) continue; float s = area(x, y) * n + R[k + 1]; if (s < best) { best = s; ax = a; cut = k; } }
  }
  int mid; if (ax < 0) { if (e - b <= 8) return; mid = (b + e) / 2; } else { float l = cl[ax], w = ch[ax] - l; mid = partition(ix.begin() + b, ix.begin() + e, [&](int t) { return min(K - 1, int((ce[t][ax] - l) / w * K)) <= cut; }) - ix.begin(); }
  int l = N.size(); N.push_back({}); N.push_back({}); N[node].left = l; N[node].count = 0; build(l, b, mid); build(l + 1, mid, e);
}
static inline float slab(const Node& n, V o, V i, float tm) {
  float a = (n.lo.x - o.x) * i.x, b = (n.hi.x - o.x) * i.x, t0 = min(a, b), t1 = max(a, b); a = (n.lo.y - o.y) * i.y; b = (n.hi.y - o.y) * i.y; t0 = max(t0, min(a, b)); t1 = min(t1, max(a, b));
  a = (n.lo.z - o.z) * i.z; b = (n.hi.z - o.z) * i.z; t0 = max(t0, min(a, b)); t1 = min(t1, max(a, b)); return t1 >= max(t0, 0.f) && t0 < tm ? max(t0, 0.f) : 1e30f;
}
struct Hit { float t; int tri; };
static Hit trace(V o, V d, float tm, bool any) {
  Hit h{tm, -1}; V inv{1 / d.x, 1 / d.y, 1 / d.z}; int st[96], sp = 0; st[sp++] = 0;
  while (sp) {
    const Node& n = N[st[--sp]]; if (n.count) {
      for (int i = n.left; i < n.left + n.count; i++) { const Tri& t = T[ix[i]]; V p = cross(d, t.e2); float det = dot(t.e1, p); if (fabsf(det) < 1e-12f) continue; float q = 1 / det; V s = o - t.a; float u = dot(s, p) * q; if (u < 0 || u > 1) continue; V r = cross(s, t.e1); float v = dot(d, r) * q; if (v < 0 || u + v > 1) continue; float k = dot(t.e2, r) * q; if (k > 1e-3f && k < h.t) { h = {k, ix[i]}; if (any) return h; } }
      continue; }
    float a = slab(N[n.left], o, inv, h.t), b = slab(N[n.left + 1], o, inv, h.t); int l = n.left, r = l + 1; if (a > b) { swap(a, b); swap(l, r); } if (b < 1e30f && sp < 94) st[sp++] = r; if (a < 1e30f && sp < 94) st[sp++] = l;
  }
  return h;
}
static V sky(V d) { float y = d.y; V c = y > 0 ? hor + (top - hor) * powf(y, .45f) : hor + (low - hor) * min(1.f, powf(-y, .3f) * 1.4f); float g = max(0.f, dot(d, sunD)); return c + glow * (powf(g, 6.f) * .5f + powf(g, 40.f)); }
static V sphere(Rng& r) { float a = r.f() * 6.2831853f, z = r.f() * 2 - 1, s = sqrtf(max(0.f, 1 - z * z)); return {s * cosf(a), z, s * sinf(a)}; }
int main(int, char** v) {
  FILE* f = fopen(v[1], "rb"); int hd[4]; fread(hd, 4, 4, f); int nt = hd[0], X = hd[1], Y = hd[2], Z = hd[3]; V lo, hi; for (V* p : {&lo, &hi, &top, &hor, &glow, &low, &sunD, &sunC}) fread(p, 12, 1, f);
  T.resize(nt); M.resize(nt); fread(T.data(), 36, nt, f); fread(M.data(), 24, nt, f); fclose(f); auto t0 = chrono::steady_clock::now();
  ix.resize(nt); lo_.resize(nt); hi_.resize(nt); ce.resize(nt); for (int i = 0; i < nt; i++) { ix[i] = i; V a = T[i].a, b = a + T[i].e1, c = a + T[i].e2; lo_[i] = vmin(a, vmin(b, c)); hi_[i] = vmax(a, vmax(b, c)); ce[i] = (lo_[i] + hi_[i]) * .5f; }
  N.reserve(nt * 2 + 2); N.push_back({}); build(0, 0, nt); float tb = chrono::duration<float>(chrono::steady_clock::now() - t0).count();
  int n = X * Y * Z, spp = atoi(v[3]); vector<V> C(n), D(n); vector<uint8_t> ok(n); atomic<int> next{0}; atomic<uint64_t> rays{0}; vector<thread> th; int k = max(1u, thread::hardware_concurrency() - 2);
  for (int w = 0; w < k; w++) th.emplace_back([&] {
    uint64_t rc = 0; for (int row; (row = next++) < Y * Z;) for (int x = 0; x < X; x++) {
      int i = row * X + x; Rng r{(uint64_t(i) + 1) * 0x9E3779B97F4A7C15ull}; V o0{lo.x + (hi.x - lo.x) * x / (X - 1), lo.y + (hi.y - lo.y) * (row % Y) / (Y - 1), lo.z + (hi.z - lo.z) * (row / Y) / (Z - 1)}, c, d1; int bad = 0;
      for (int s = 0; s < spp; s++) {
        V d0 = sphere(r), d = d0, o = o0, t{1, 1, 1}, acc;
        for (int b = 0; b < 5; b++) {
          Hit h = trace(o, d, 1e9f, false); rc++; if (h.tri < 0) { acc = acc + t * sky(d); break; }
          V g = norm(cross(T[h.tri].e1, T[h.tri].e2)); if (dot(g, d) > 0) { if (!b) bad++; g = g * -1; } const Mat& m = M[h.tri]; acc = acc + t * m.emit; t = t * m.col; o = o + d * h.t + g * 2e-2f;
          float cs = dot(g, sunD); if (cs > 0) { rc++; if (trace(o, sunD, 1e9f, true).tri < 0) acc = acc + t * sunC * cs; }
          if (b > 1) { float q = min(.95f, mx(t) * 1.5f); if (r.f() > q) break; t = t * (1 / q); } d = norm(g + sphere(r));
        }
        float q = mx(acc); if (q > 30) acc = acc * (30 / q); c = c + acc; d1 = d1 + d0 * (acc.x * .3f + acc.y * .59f + acc.z * .11f);
      }
      C[i] = c * (1.f / spp); float l = max(1e-6f, C[i].x * .3f + C[i].y * .59f + C[i].z * .11f); D[i] = d1 * (2.f / spp / l); ok[i] = bad * 3 < spp;
    }
    rays += rc; });
  for (auto& t : th) t.join();
  for (int it = 0; it < 24; it++) { vector<uint8_t> o2 = ok; bool any = false; for (int z = 0; z < Z; z++) for (int y = 0; y < Y; y++) for (int x = 0; x < X; x++) { int i = (z * Y + y) * X + x; if (ok[i]) continue; V c, d; float w = 0; for (int q = 0; q < 6; q++) { int a = x + (q == 0) - (q == 1), b = y + (q == 2) - (q == 3), e = z + (q == 4) - (q == 5); if (a < 0 || b < 0 || e < 0 || a >= X || b >= Y || e >= Z) continue; int j = (e * Y + b) * X + a; if (ok[j]) { c = c + C[j]; d = d + D[j]; w++; } } if (w) { C[i] = c * (1 / w); D[i] = d * (1 / w); o2[i] = 1; any = true; } } ok = o2; if (!any) break; }
  FILE* q = fopen(v[2], "wb"); fwrite(C.data(), 12, n, q); fwrite(D.data(), 12, n, q); fclose(q); float s = chrono::duration<float>(chrono::steady_clock::now() - t0).count(); printf("%d triangles, BVH %.2f s, %dx%dx%d probes, %d rays each, %.1f s, %.0f M rays/s\n", nt, tb, X, Y, Z, spp, s, rays / (s - tb) / 1e6);
}
