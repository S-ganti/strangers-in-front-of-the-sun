// Offline light. A multithreaded path tracer that stands on every corner of a room and writes down all the light that reaches it:
// sky, glowing things, and sunlight that has bounced (five bounces). Being path-traced, it holds the ambient occlusion too.
// Sunlight that arrives directly is left to the page, which draws it with moving shadows.
//   light <scene.bin> <out.bin> <rays per corner>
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
  FILE* f = fopen(v[1], "rb"); int hd[2]; fread(hd, 4, 2, f); int nt = hd[0], n = hd[1]; for (V* p : {&top, &hor, &glow, &low, &sunD, &sunC}) fread(p, 12, 1, f);
  vector<V> P(n), Q(n), C(n); T.resize(nt); M.resize(nt); fread(T.data(), 36, nt, f); fread(M.data(), 24, nt, f); fread(P.data(), 12, n, f); fread(Q.data(), 12, n, f); fclose(f); auto t0 = chrono::steady_clock::now();
  ix.resize(nt); lo_.resize(nt); hi_.resize(nt); ce.resize(nt); for (int i = 0; i < nt; i++) { ix[i] = i; V a = T[i].a, b = a + T[i].e1, c = a + T[i].e2; lo_[i] = vmin(a, vmin(b, c)); hi_[i] = vmax(a, vmax(b, c)); ce[i] = (lo_[i] + hi_[i]) * .5f; }
  N.reserve(nt * 2 + 2); N.push_back({}); build(0, 0, nt); int spp = atoi(v[3]); atomic<int> next{0}; atomic<uint64_t> rays{0}; vector<thread> th; int k = max(1u, thread::hardware_concurrency() - 2);
  for (int w = 0; w < k; w++) th.emplace_back([&] {
    uint64_t rc = 0; for (int a; (a = next.fetch_add(256)) < n;) for (int i = a; i < min(n, a + 256); i++) {
      V nn = norm(Q[i]), c; int used = 0; Rng r{0x9E3779B97F4A7C15ull}; float jx = fmodf(i * .7548776662f, 1.f), jy = fmodf(i * .5698402910f, 1.f);   // the same even spread of directions everywhere, turned a little per corner
      V s = fabsf(nn.y) > .9f ? V{1, 0, 0} : norm(cross({0, 1, 0}, nn)), t2 = cross(nn, s);
      for (int q = 0; q < spp; q++) {
        float u = fmodf((q + .5f) / spp + jx, 1.f), ph = 6.2831853f * fmodf(q * .6180339887f + jy, 1.f), rr = sqrtf(u); V d = norm(s * (rr * cosf(ph)) + t2 * (rr * sinf(ph)) + nn * sqrtf(max(1e-4f, 1 - u))), o = P[i] + nn * .02f, t{1, 1, 1}, acc; r.s += 0x632BE59BD9B4E019ull * (i + 1); bool in = false;
        for (int b = 0; b < 5; b++) {
          Hit h = trace(o, d, 1e9f, false); rc++; if (h.tri < 0) { acc = acc + t * sky(d); break; }
          V g = norm(cross(T[h.tri].e1, T[h.tri].e2)); if (dot(g, d) > 0) { if (!b && h.t < .6f) { in = true; break; } g = g * -1; } const Mat& m = M[h.tri]; acc = acc + t * m.emit; t = t * m.col; o = o + d * h.t + g * 1e-2f;
          float cs = dot(g, sunD); if (cs > 0) { rc++; if (trace(o, sunD, 1e9f, true).tri < 0) acc = acc + t * sunC * cs; }
          if (b > 1) { float z = min(.95f, mx(t) * 1.5f); if (r.f() > z) break; t = t * (1 / z); } d = norm(g + sphere(r));
        }
        if (in) continue; float z = mx(acc); if (z > 12) acc = acc * (12 / z); c = c + acc; used++;
      }
      C[i] = used > spp / 12 ? c * (1.f / used) : V{};
    }
    rays += rc; });
  for (auto& t : th) t.join(); FILE* q = fopen(v[2], "wb"); fwrite(C.data(), 12, n, q); fclose(q); float s = chrono::duration<float>(chrono::steady_clock::now() - t0).count(); printf("%d triangles, %d corners, %d rays each, %.1f s, %.0f M rays/s\n", nt, n, spp, s, rays / s / 1e6);
}
