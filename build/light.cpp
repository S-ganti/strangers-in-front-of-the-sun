// The light in the rooms. Every photograph is a lamp: this stands on every corner of a room, looks at every part of the photograph that
// the corner can see, then lets the light bounce until it settles. It also measures the light hanging in the air, and where a visitor can stand.
//   light <scene.bin> <out.bin> <bounce rays per corner>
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
struct Tri { V a, e1, e2; };
struct Node { V lo; int left; V hi; int count; };
struct Rng { uint64_t s; float f() { s = s * 6364136223846793005ull + 1442695040888963407ull; uint32_t x = uint32_t(((s >> 18) ^ s) >> 27), r = s >> 59; x = (x >> r) | (x << ((32 - r) & 31)); return (x >> 8) * 0x1p-24f; } };
static vector<Tri> T; static vector<Node> N; static vector<int> ix; static vector<V> lo_, hi_, ce;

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

struct Lamp { V p, n, c; float a; };
template <class F> static void each(int n, F f) { atomic<int> next{0}; vector<thread> th; int k = max(1u, thread::hardware_concurrency() - 2); for (int w = 0; w < k; w++) th.emplace_back([&] { for (int a; (a = next.fetch_add(128)) < n;) for (int i = a; i < min(n, a + 128); i++) f(i); }); for (auto& t : th) t.join(); }
static bool open(V a, V b) { V d = b - a; float l = sqrtf(dot(d, d)); d = d * (1 / l); return trace(a, d, l - .05f, true).tri < 0; }
int main(int, char** v) {
  FILE* f = fopen(v[1], "rb"); int hd[8]; fread(hd, 4, 8, f); int n = hd[0], nt = hd[1], nl = hd[2], gx = hd[3], gy = hd[4], gz = hd[5], wx = hd[6], wz = hd[7]; float bx[6], wb[6]; fread(bx, 4, 6, f); fread(wb, 4, 6, f);
  vector<V> P(n), Q(n), A(n), S(n); vector<int> I(nt * 3); vector<Lamp> L(nl); fread(P.data(), 12, n, f); fread(Q.data(), 12, n, f); fread(A.data(), 12, n, f); fread(I.data(), 4, nt * 3, f); fread(L.data(), sizeof(Lamp), nl, f); fclose(f); auto t0 = chrono::steady_clock::now();
  T.resize(nt); ix.resize(nt); lo_.resize(nt); hi_.resize(nt); ce.resize(nt); vector<V> to(n); vector<int> cnt(n);
  for (int i = 0; i < nt; i++) { V a = P[I[i * 3]], b = P[I[i * 3 + 1]], c = P[I[i * 3 + 2]]; T[i] = {a, b - a, c - a}; ix[i] = i; lo_[i] = vmin(a, vmin(b, c)); hi_[i] = vmax(a, vmax(b, c)); ce[i] = (lo_[i] + hi_[i]) * .5f; V m = (a + b + c) * (1 / 3.f); for (int j = 0; j < 3; j++) { to[I[i * 3 + j]] = to[I[i * 3 + j]] + m; cnt[I[i * 3 + j]]++; } }
  N.reserve(nt * 2 + 2); N.push_back({}); build(0, 0, nt);
  // stand a little in from the corner, and a little off the surface, so no corner starts inside its neighbour
  for (int i = 0; i < n; i++) { V d = cnt[i] ? to[i] * (1.f / cnt[i]) - P[i] : V{}; float l = sqrtf(dot(d, d)); S[i] = P[i] + d * (l > 1e-6f ? min(.05f, l * .25f) / l : 0) + Q[i] * .012f; }
  vector<V> D(n), B(n), C(n); vector<float> see(n);
  auto direct = [&](V p, V q, bool air, float& vis) { V c; float all = 0, got = 0; for (auto& e : L) { V d = e.p - p; float r2 = dot(d, d), r = sqrtf(r2); d = d * (1 / r); float k = -dot(d, e.n); if (k <= 0) continue; float s = air ? .25f : dot(q, d); if (s <= 0) continue; float w = s * k * e.a / (3.14159265f * r2 + e.a), m = w * (mx(e.c) + .02f); all += m; if (w * mx(e.c) < 1e-6f) { continue; } if (open(p, e.p)) { c = c + e.c * w; got += m; } } vis = all > 0 ? got / all : 0; return c; };
  each(n, [&](int i) { D[i] = direct(S[i], Q[i], false, see[i]); }); C = D; int spp = atoi(v[3]);
  vector<vector<int>> nb(n); for (int i = 0; i < nt; i++) for (int j = 0; j < 3; j++) { nb[I[i * 3 + j]].push_back(I[i * 3 + (j + 1) % 3]); nb[I[i * 3 + j]].push_back(I[i * 3 + (j + 2) % 3]); }
  vector<uint8_t> bad(n);
  auto bounce = [&](V p, V q, int i, int m, bool air, bool* in) { V c; int back = 0; float jx = fmodf(i * .7548776662f, 1.f), jy = fmodf(i * .5698402910f, 1.f); V s = fabsf(q.y) > .9f ? V{1, 0, 0} : norm(cross({0, 1, 0}, q)), t2 = cross(q, s);
    for (int k = 0; k < m; k++) { float u = fmodf((k + .5f) / m + jx, 1.f), ph = 6.2831853f * fmodf(k * .6180339887f + jy, 1.f); V d; if (air) { float z = 1 - 2 * u, r = sqrtf(max(0.f, 1 - z * z)); d = {r * cosf(ph), z, r * sinf(ph)}; } else { float r = sqrtf(u); d = norm(s * (r * cosf(ph)) + t2 * (r * sinf(ph)) + q * sqrtf(max(1e-4f, 1 - u))); }
      Hit h = trace(p, d, 1e9f, false); if (h.tri < 0) continue; const Tri& t = T[h.tri]; V g = cross(t.e1, t.e2); if (dot(g, d) > 0) { if (h.t < .5f) back++; continue; } V o = p + d * h.t - t.a, pp = cross(d, t.e2); float q2 = 1 / dot(t.e1, pp), uu = dot(p - t.a, pp) * q2; V r = cross(p - t.a, t.e1); float vv = dot(d, r) * q2; (void)o; const int* e = &I[h.tri * 3]; float w = 1 - uu - vv; c = c + (C[e[0]] * A[e[0]]) * w + (C[e[1]] * A[e[1]]) * uu + (C[e[2]] * A[e[2]]) * vv; }
    if (in) *in = back > m / 3; return c * (1.f / m); };
  for (int pass = 0; pass < 4; pass++) {
    each(n, [&](int i) { bool in; B[i] = bounce(S[i], Q[i], i, spp, false, &in); bad[i] = in; });
    for (int r = 0; r < 3; r++) { auto G = B; each(n, [&](int i) { V c = G[i] * 2; float w = 2; for (int j : nb[i]) { c = c + G[j]; w++; } B[i] = c * (1 / w); }); }
    for (int i = 0; i < n; i++) C[i] = D[i] + B[i]; }
  for (int r = 0; r < 2; r++) for (int i = 0; i < n; i++) if (bad[i]) { V c; int k = 0; for (int j : nb[i]) if (!bad[j]) { c = c + C[j]; k++; } if (k) { C[i] = c * (1.f / k); bad[i] = 0; } }
  vector<V> F(gx * gy * gz); each(gx * gy * gz, [&](int i) { int x = i % gx, y = i / gx % gy, z = i / gx / gy; V p{bx[0] + (bx[3] - bx[0]) * (x + .5f) / gx, bx[1] + (bx[4] - bx[1]) * (y + .5f) / gy, bx[2] + (bx[5] - bx[2]) * (z + .5f) / gz}; float a; F[i] = direct(p, {0, 1, 0}, true, a) + bounce(p, {0, 1, 0}, i, 96, true, nullptr); });
  // the lowest place in each square with room for a person above it
  vector<float> W(wx * wz); each(wx * wz, [&](int i) { float x = wb[0] + (wb[2] - wb[0]) * ((i % wx) + .5f) / wx, z = wb[1] + (wb[3] - wb[1]) * ((i / wx) + .5f) / wz, y = wb[4], got = -99; for (int k = 0; k < 12 && y < wb[5]; k++) { Hit h = trace({x, y, z}, {0, 1, 0}, 1e9f, false); float top = h.tri < 0 ? 1e9f : y + h.t; if (h.tri >= 0 && norm(cross(T[h.tri].e1, T[h.tri].e2)).y > .05f) { y = top + .03f; continue; } /* looking up through a top: this is inside something solid */ Hit dn = trace({x, min(top, y + 3.f) - .02f, z}, {0, -1, 0}, 1e9f, false); if (dn.tri >= 0) { float g = min(top, y + 3.f) - .02f - dn.t; V nn = norm(cross(T[dn.tri].e1, T[dn.tri].e2)); if (nn.y > .6f && top - g > 2.05f && g < wb[5]) { got = g; break; } } if (top > 1e8f) break; y = top + .03f; } W[i] = got; });
  FILE* q = fopen(v[2], "wb"); fwrite(C.data(), 12, n, q); fwrite(see.data(), 4, n, q); fwrite(F.data(), 12, F.size(), q); fwrite(W.data(), 4, W.size(), q); fclose(q);
  printf("%d corners %d triangles %d lamps, %.1f s\n", n, nt, nl, chrono::duration<float>(chrono::steady_clock::now() - t0).count());
}
