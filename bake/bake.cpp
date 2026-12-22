// Offline light. A multithreaded path tracer that fills each hall's lightmap: cosine-weighted hemisphere sampling,
// next-event estimation to every lamp, sun and photograph, Russian roulette, a binned-SAH BVH. The stored value is
// irradiance / pi, i.e. what a white surface would reflect. Direct sun is left out: the page draws that itself, sharp.
//   bake <scene.bin> <out.pfm> <samples>
#include <algorithm>
#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <thread>
#include <vector>
using namespace std;
struct V { float x = 0, y = 0, z = 0; };
static V operator+(V a, V b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
static V operator-(V a, V b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
static V operator*(V a, float s) { return {a.x * s, a.y * s, a.z * s}; }
static V operator*(V a, V b) { return {a.x * b.x, a.y * b.y, a.z * b.z}; }
static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static V cross(V a, V b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static float len(V a) { return sqrtf(dot(a, a)); }
static V norm(V a) { return a * (1 / len(a)); }
static float mx(V a) { return max(a.x, max(a.y, a.z)); }
struct Tri { V a, e1, e2, n; int mat; };              // mat >= 0 surface, < 0 lamp ~mat
struct Patch { V o, u, v, n; int mat, x, y, w, h; };
struct Lamp { V a, e1, e2, n, emit; float area, cdf; };
struct Node { V lo; int left; V hi; int count; };
struct Rng { uint64_t s; float f() { s = s * 6364136223846793005ull + 1442695040888963407ull; uint32_t x = uint32_t(((s >> 18) ^ s) >> 27), r = s >> 59; x = (x >> r) | (x << ((32 - r) & 31)); return (x >> 8) * 0x1p-24f; } };
static vector<Tri> T; static vector<Patch> Pt; static vector<Lamp> L; static vector<V> alb; static vector<Node> N; static vector<int> ix;
static V sky, sunDir, sunCol; static bool hasSun; static float lampTotal;

static void build(int node, int b, int e, vector<V>& c) {
  V lo{1e9, 1e9, 1e9}, hi{-1e9, -1e9, -1e9};
  for (int i = b; i < e; i++) { const Tri& t = T[ix[i]]; for (V p : {t.a, t.a + t.e1, t.a + t.e2}) { lo = {min(lo.x, p.x), min(lo.y, p.y), min(lo.z, p.z)}; hi = {max(hi.x, p.x), max(hi.y, p.y), max(hi.z, p.z)}; } }
  N[node].lo = lo; N[node].hi = hi; N[node].left = b; N[node].count = e - b;
  if (e - b <= 2) return;
  float best = 1e30f, area0 = 0; int ax = -1; float cut = 0; { V d = hi - lo; area0 = d.x * d.y + d.y * d.z + d.z * d.x; }
  for (int a = 0; a < 3; a++) {
    auto g = [&](V v) { return a == 0 ? v.x : a == 1 ? v.y : v.z; };
    float l = 1e9, h = -1e9; for (int i = b; i < e; i++) { float v = g(c[ix[i]]); l = min(l, v); h = max(h, v); } if (h - l < 1e-5f) continue;
    for (int k = 1; k < 16; k++) {
      float s = l + (h - l) * k / 16; V A[2] = {{1e9, 1e9, 1e9}, {1e9, 1e9, 1e9}}, B[2] = {{-1e9, -1e9, -1e9}, {-1e9, -1e9, -1e9}}; int n[2] = {0, 0};
      for (int i = b; i < e; i++) { const Tri& t = T[ix[i]]; int q = g(c[ix[i]]) >= s; n[q]++; for (V p : {t.a, t.a + t.e1, t.a + t.e2}) { A[q] = {min(A[q].x, p.x), min(A[q].y, p.y), min(A[q].z, p.z)}; B[q] = {max(B[q].x, p.x), max(B[q].y, p.y), max(B[q].z, p.z)}; } }
      if (!n[0] || !n[1]) continue; float co = 0; for (int q = 0; q < 2; q++) { V d = B[q] - A[q]; co += n[q] * (d.x * d.y + d.y * d.z + d.z * d.x); }
      if (co < best) { best = co; ax = a; cut = s; }
    }
  }
  if (ax < 0 || best >= area0 * (e - b)) { if (e - b <= 8 || ax < 0) return; }
  auto mid = partition(ix.begin() + b, ix.begin() + e, [&](int i) { V v = c[i]; return (ax == 0 ? v.x : ax == 1 ? v.y : v.z) < cut; }) - ix.begin();
  int l = N.size(); N.push_back({}); N.push_back({}); N[node].left = l; N[node].count = 0; build(l, b, mid, c); build(l + 1, mid, e, c);
}
struct Hit { float t; int tri; };
static inline bool slab(const Node& n, V o, V inv, float tm) {
  float a = (n.lo.x - o.x) * inv.x, b = (n.hi.x - o.x) * inv.x, t0 = min(a, b), t1 = max(a, b);
  a = (n.lo.y - o.y) * inv.y; b = (n.hi.y - o.y) * inv.y; t0 = max(t0, min(a, b)); t1 = min(t1, max(a, b));
  a = (n.lo.z - o.z) * inv.z; b = (n.hi.z - o.z) * inv.z; t0 = max(t0, min(a, b)); t1 = min(t1, max(a, b)); return t1 >= max(t0, 0.f) && t0 < tm;
}
static Hit trace(V o, V d, float tm, bool any = false) {
  Hit h{tm, -1}; V inv{1 / d.x, 1 / d.y, 1 / d.z}; int st[64], sp = 0; st[sp++] = 0;
  while (sp) {
    const Node& n = N[st[--sp]]; if (!slab(n, o, inv, h.t)) continue;
    if (!n.count) { st[sp++] = n.left; st[sp++] = n.left + 1; continue; }
    for (int i = n.left; i < n.left + n.count; i++) {
      const Tri& t = T[ix[i]]; if (any && t.mat < 0) continue; V p = cross(d, t.e2); float det = dot(t.e1, p); if (fabsf(det) < 1e-12f) continue; float q = 1 / det; V s = o - t.a; float u = dot(s, p) * q; if (u < 0 || u > 1) continue;
      V r = cross(s, t.e1); float v = dot(d, r) * q; if (v < 0 || u + v > 1) continue; float k = dot(t.e2, r) * q; if (k > 1e-4f && k < h.t) { h = {k, ix[i]}; if (any) return h; }
    }
  }
  return h;
}
static V hemi(V n, Rng& r) { float a = r.f() * 6.2831853f, z = r.f() * 2 - 1, s = sqrtf(max(0.f, 1 - z * z)); V d = n + V{s * cosf(a), s * sinf(a), z}; float l = len(d); return l < 1e-4f ? n : d * (1 / l); }
static V direct(V p, V n, V /*unused*/, Rng& r) {      // radiance from lamps reflected by white
  if (L.empty()) return {}; float k = r.f() * lampTotal; int a = 0, b = L.size() - 1; while (a < b) { int m = (a + b) / 2; if (L[m].cdf < k) a = m + 1; else b = m; }
  const Lamp& l = L[a]; float s = sqrtf(r.f()), t = r.f(); V q = l.a + l.e1 * (1 - s) + l.e2 * (s * t); V d = q - p; float D2 = dot(d, d), D = sqrtf(D2); d = d * (1 / D);
  float c0 = dot(n, d), c1 = -dot(l.n, d); if (c0 <= 0 || c1 <= 0) return {}; if (trace(p, d, D - 2e-3f, true).tri >= 0) return {};
  float w = a ? l.cdf - L[a - 1].cdf : l.cdf; return l.emit * min(c0 * c1 * l.area / max(D2, 1e-3f) / 3.14159265f * (lampTotal / w), 400.f);
}
int main(int argc, char** argv) {
  FILE* f = fopen(argv[1], "rb"); int hd[6]; fread(hd, 4, 6, f); int W = hd[0], H = hd[1], nm = hd[2], np = hd[3], nl = hd[4]; hasSun = hd[5];
  fread(&sky, 12, 1, f); fread(&sunDir, 12, 1, f); fread(&sunCol, 12, 1, f); alb.resize(nm); fread(alb.data(), 12, nm, f);
  for (int i = 0; i < np; i++) { Patch p; fread(&p.o, 12, 1, f); fread(&p.u, 12, 1, f); fread(&p.v, 12, 1, f); int q[5]; fread(q, 4, 5, f); p.mat = q[0]; p.x = q[1]; p.y = q[2]; p.w = q[3]; p.h = q[4]; p.n = norm(cross(p.u, p.v)); Pt.push_back(p); T.push_back({p.o, p.u, p.u + p.v, p.n, p.mat}); T.push_back({p.o, p.u + p.v, p.v, p.n, p.mat}); }
  for (int i = 0; i < nl; i++) { Lamp l; fread(&l.a, 12, 1, f); fread(&l.e1, 12, 1, f); fread(&l.e2, 12, 1, f); fread(&l.emit, 12, 1, f); V c = cross(l.e1, l.e2); l.area = len(c) / 2; l.n = norm(c); lampTotal += l.area * mx(l.emit); l.cdf = lampTotal; T.push_back({l.a, l.e1, l.e2, l.n, ~i}); L.push_back(l); }
  fclose(f); int spp = atoi(argv[3]); ix.resize(T.size()); vector<V> c; for (size_t i = 0; i < T.size(); i++) { ix[i] = i; c.push_back(T[i].a + (T[i].e1 + T[i].e2) * (1 / 3.f)); }
  N.reserve(T.size() * 2 + 2); N.push_back({}); build(0, 0, T.size(), c);
  vector<V> img(W * H); vector<float> ok(W * H, 0); struct Job { int p, y; }; vector<Job> jobs; for (int i = 0; i < np; i++) for (int y = 0; y < Pt[i].h; y++) jobs.push_back({i, y});
  atomic<size_t> next{0}; atomic<uint64_t> rays{0}; auto t0 = chrono::steady_clock::now(); vector<thread> th; int nt = max(1u, thread::hardware_concurrency() - 2);
  for (int k = 0; k < nt; k++) th.emplace_back([&, k] {
    uint64_t rc = 0;
    for (size_t j; (j = next++) < jobs.size();) {
      const Patch& p = Pt[jobs[j].p]; int y = jobs[j].y; Rng r{(j + 1) * 0x9E3779B97F4A7C15ull};
      for (int x = 0; x < p.w; x++) {
        V sum; int bad = 0;
        for (int s = 0; s < spp; s++) {
          float a = min(max((x + (r.f() - .5f)) / max(1, p.w - 1), 2e-3f), .998f), b = min(max((y + (r.f() - .5f)) / max(1, p.h - 1), 2e-3f), .998f);
          V o = p.o + p.u * a + p.v * b + p.n * 1e-3f, n = p.n, th{1, 1, 1}, acc = direct(o, n, {}, r); V d = hemi(n, r); rc += 2;
          for (int bounce = 0; bounce < 8; bounce++) {
            Hit h = trace(o, d, 1e9f); rc++;
            if (h.tri < 0) { acc = acc + th * sky; break; }
            const Tri& t = T[h.tri]; if (dot(t.n, d) > 0) { if (!bounce) bad++; break; } if (t.mat < 0) break;   // lamps were already sampled
            o = o + d * h.t + t.n * 1e-3f; n = t.n; th = th * alb[t.mat];
            V e = direct(o, n, {}, r); rc++; if (hasSun) { float cs = dot(n, sunDir); if (cs > 0 && trace(o, sunDir, 1e9f, true).tri < 0) e = e + sunCol * cs; rc++; }
            acc = acc + th * e; if (bounce > 1) { float q = min(.95f, mx(th)); if (r.f() > q) break; th = th * (1 / q); } d = hemi(n, r);
          }
          float m = mx(acc); if (m > 60) acc = acc * (60 / m); sum = sum + acc;
        }
        int q = (p.y + y) * W + p.x + x; img[q] = sum * (1.f / spp); ok[q] = bad * 4 < spp ? 1 : 0;
      }
    }
    rays += rc;
  });
  for (auto& t : th) t.join(); float sec = chrono::duration<float>(chrono::steady_clock::now() - t0).count();
  // Texels buried under another object saw only its inside: refill them from lit neighbours in the same chart.
  for (auto& p : Pt) for (int it = 0; it < 64; it++) { bool any = false; vector<pair<int, V>> up; for (int y = 0; y < p.h; y++) for (int x = 0; x < p.w; x++) { int q = (p.y + y) * W + p.x + x; if (ok[q] > 0) continue; V s; float w = 0; for (int dy = -1; dy < 2; dy++) for (int dx = -1; dx < 2; dx++) { int X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= p.w || Y >= p.h) continue; int k = (p.y + Y) * W + p.x + X; if (ok[k] > 0) { s = s + img[k]; w++; } } if (w) up.push_back({q, s * (1 / w)}); } for (auto& u : up) { img[u.first] = u.second; ok[u.first] = 1; any = true; } if (!any) break; }
  FILE* o = fopen(argv[2], "wb"); fprintf(o, "PF\n%d %d\n-1.0\n", W, H); fwrite(img.data(), 12, W * H, o); fclose(o);
  printf("%zu tris, %dx%d, %d spp, %.1f s, %.0f M rays/s\n", T.size(), W, H, spp, sec, rays / sec / 1e6);
}
