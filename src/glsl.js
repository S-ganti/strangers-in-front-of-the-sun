export const COMMON = /* glsl */`precision highp float; precision highp sampler3D;
#ifdef PLAIN
#define STEPS 3
#else
#define STEPS 6
#endif
uniform sampler2D uHero, uNoise; uniform sampler3D uAir; uniform vec3 uEye, uHC, uHR, uHU, uLo, uSz; uniform float uHas, uHW, uFog, uGain, uCon, uMono, uTime, uClipY, uDim, uSat;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 look(vec3 c){ c = max(c, 0.)*uGain; c = max(mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, uSat*(1. - uMono)), 0.); c = pow(1. - exp(-c), vec3(uCon))*uDim; float n = ign(gl_FragCoord.xy) - .5; vec3 s = sqrt(c) + n*.010; return s*s*step(0., s); }
vec3 airAt(vec3 p){ return texture(uAir, (p - uLo)/uSz).rgb; }
// Light hanging in the air between the eye and a surface, taken from the light measured in the room.
vec3 air(vec3 c, vec3 P){ vec3 d = P - uEye; float L = length(d), j = fract(ign(gl_FragCoord.xy + 17.) + floor(uTime*60.)*.61803), dt = L/float(STEPS); d /= L; vec3 s = vec3(0.); for (int i = 0; i < STEPS; i++) { float t = (float(i) + j)*dt; s += airAt(uEye + d*t)*exp(-uFog*t); }
  float f = 1. + 1.6*uHas*pow(max(dot(d, normalize(uHC - uEye)), 0.), 6.); return c*exp(-uFog*L) + s*dt*uFog*f; }
// Where a reflected ray meets the photograph, and how soft it is by then.
vec3 photo(vec3 P, vec3 R, float rough){ if (uHas < .5) return vec3(0.); vec3 N = normalize(cross(uHR, uHU)); float k = dot(R, N); if (k > -.002) return vec3(0.); float t = dot(uHC - P, N)/k; if (t < 0.) return vec3(0.); vec3 q = P + R*t - uHC; vec2 uv = vec2(dot(q, uHR)/dot(uHR, uHR), dot(q, uHU)/dot(uHU, uHU));
  float s = rough*t/length(uHR) + .002; vec2 w = 1. - smoothstep(1. - s, 1. + s, abs(uv)); return textureLod(uHero, clamp(uv, -1., 1.)*.5 + .5, log2(max(s*uHW*.6, 1.))).rgb*w.x*w.y; }
`
export const SOLID_V = /* glsl */`attribute vec4 pos, nrm, lit; uniform vec3 uO; uniform float uS; varying vec3 vP, vN; varying vec4 vL; varying vec2 vM;
void main(){ vP = pos.xyz*uS + uO; vN = nrm.xyz/127.; vM = vec2(nrm.w, pos.w/8000.); vL = lit; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const SOLID_F = COMMON + /* glsl */`varying vec3 vP, vN; varying vec4 vL; varying vec2 vM; uniform sampler2D uStone, uPave, uMirror, uLore; uniform vec4 uMark; uniform float uDays; uniform vec2 uRes; uniform float uRip; uniform vec2 uTop; uniform vec3 uLift;
#ifdef FAR
vec4 tri(sampler2D t, vec3 p, vec3 n, vec3 dx, vec3 dy){ return vec4(0., 0., 0., 0.711); }
#else
vec4 tri(sampler2D t, vec3 p, vec3 n, vec3 dx, vec3 dy){ vec3 w = abs(n); w *= w; w *= w; w *= w; w /= w.x + w.y + w.z; vec4 o = vec4(0.);
  if (w.x > .02) { vec3 c = textureGrad(t, p.zy, dx.zy, dy.zy).rgb; o += w.x*vec4(0., c.g - .5, .5 - c.r, c.b); } if (w.y > .02) { vec3 c = textureGrad(t, p.xz, dx.xz, dy.xz).rgb; o += w.y*vec4(.5 - c.r, 0., c.g - .5, c.b); } if (w.z > .02) { vec3 c = textureGrad(t, p.xy, dx.xy, dy.xy).rgb; o += w.z*vec4(.5 - c.r, c.g - .5, 0., c.b); } return mix(o, vec4(0., 0., 0., 0.711), smoothstep(28., 44., length(vP - uEye))); }
#endif
// One cut out of the picture of ceilings, scenes and seals: q = place on the picture, S = how many metres the whole picture would measure. x = depth, yz = slope.
vec3 cutout(vec2 q, vec2 S, float m){ vec2 g = vec2(m/S.x, 0.), h = vec2(0., m/S.y); float e = max(.02, m*.8); vec2 a = vec2(e/S.x, 0.), b = vec2(0., e/S.y); float c = textureGrad(uLore, q, g, h).r; return vec3(c, vec2(textureGrad(uLore, q + a, g, h).r - c, textureGrad(uLore, q + b, g, h).r - c)*.03/e); }
float ink(float d, float w, float m){ return clamp((w*.5 - abs(d))/m + .5, 0., 1.)*min(1., w/m); }      // a line w metres wide, seen with pixels m metres wide
#ifdef HALL
float ember = 0.;
// The title is light, thrown from one place at eye height. From there it reads as if it were set on a page; from anywhere else it lies across wall, ring and dome.
// Behind the words stands a sun, and letters in front of it are dark. rgb = the light, w = how much of the stone's own light the letters take away.
uniform sampler2D uTitle; uniform mat4 uCast; uniform vec3 uCastE, uSunC; uniform vec4 uSunP, uBox; uniform vec2 uShow;
vec4 thrown(vec3 P, vec3 n){ vec4 h = uCast*vec4(P, 1.); vec2 u = h.xy/h.w*.5 + .5, t = (u - uBox.xy)/uBox.zw, gx = dFdx(t), gy = dFdy(t); float s = length((u - uSunP.xy)*vec2(uSunP.w, 1.)) - uSunP.z, w = max(fwidth(s), 1e-4); vec3 d = P - uCastE;
  if (uShow.x <= 0. || h.w < 1. || dot(n, d) > 0. || abs(u.x - .5) > .75 || abs(u.y - .5) > .75) return vec4(0.);
  float k = (-24. - uCastE.z)/d.z; if (k > 0. && k < .965) { vec2 q = uCastE.xy + d.xy*k - vec2(0., 6.); float r = length(q), a = degrees(atan(q.y, q.x)); if (r > 21.2 && r < 26. && (a < 39.5 || a > 58.5)) return vec4(0.); }      // the ring stands in the way and keeps its shadow
  float a = max(abs(t.x - .5), abs(t.y - .5)) < .5 ? textureGrad(uTitle, t, gx, gy).r : 0., o = clamp(.5 - s/w, 0., 1.), rim = exp(-abs(s)*70.)*uShow.y, f = uShow.x*mix(.62, 1., dot(n, -normalize(d)));
  return vec4((uSunC*(o*(1. - a)*(.72 + .50*smoothstep(0., 1., -s/uSunP.z)) + .10*(1. - o)*exp(-max(s, 0.)*11.)) + vec3(.66, .655, .64)*(a*(1. - o*(1. - uShow.y)) + rim*(1. - a)))*f, uShow.x*mix(a*.5, mix(.78 + .20*uShow.y, 1., a), o)); }
uniform sampler2D uFace, uRim, uWords; uniform mat4 uFall; uniform float uLit;
const float PI = 3.14159265; const vec3 LFROM = vec3(-.62, .55, .56), LAMP = vec3(.050, .048, .045);   // one quiet lamp on the stone, from high on the left
// The carved ring, unrolled: where on the strip this point lies, and which way the strip runs there. xyz = slope added to the normal, w = how much sky it sees.
vec4 carve(vec3 p, vec3 n){ float a = atan(p.y, p.x), r = length(p.xy), other = atan(p.x, -p.y); vec2 e = p.xy/r; vec3 up, run; vec4 c;   // a second unrolling, so that the seam of the angle never shows
  if (abs(n.z) > .7) { float s = n.z > 0. ? -1. : 1.; vec2 u = vec2(s*a/PI, (r - 21.2)/4.8), w = vec2(s*other/PI, u.y); c = textureGrad(uFace, u, dFdx(w), dFdy(w)); up = vec3(e, 0.); run = s*vec3(-e.y, e.x, 0.); }
  else { float s = dot(n.xy, e) > 0. ? 1. : -1.; vec2 u = vec2(s*a*2.5/PI, (p.z + 1.6)/3.2), w = vec2(s*other*2.5/PI, u.y); c = textureGrad(uRim, u, dFdx(w), dFdy(w)); up = vec3(0., 0., 1.); run = s*vec3(-e.y, e.x, 0.); }
  ember = max(0., c.a - .01); vec2 d = c.rg*2. - 1.; float z = sqrt(max(.04, 1. - dot(d, d))); return vec4((run*d.x + up*d.y)/z, c.b); }
// Writings on the wall beside each door: ten panels, 7 by 14 metres. x = depth of the cut, yz = its slope along the wall and up, w = on a panel.
vec4 words(vec3 p, vec3 dx, vec3 dy){ float t = atan(p.x, -p.z), k, u; if (p.z > 1.6) { if (p.x > 0.) return vec4(0.); k = 0.; u = (9.6 - p.z)/7. + .5; } else { float g = (t + PI*.5)/(PI/9.); k = floor(g); u = (g - k - .5)*(PI/9.)*48./7. + .5; k += 1.; }
  float v = (p.y - 1.)/14.; if (u < .002 || u > .998 || v < .002 || v > .998 || k > 9.) return vec4(0.); vec2 o = vec2(mod(k, 5.), 1. - floor(k/5.)), S = vec2(.2, .5), q = (o + vec2(u, v))*S; float m = max(length(vec2(length(dx.xz), dx.y)), length(vec2(length(dy.xz), dy.y))); vec2 g = vec2(m/7., 0.)*S, h = vec2(0., m/14.)*S; float e = max(.012, m*.7);
  float c = textureGrad(uWords, q, g, h).r; vec2 d = vec2(textureGrad(uWords, q + vec2(e/7.*S.x, 0.), g, h).r - c, textureGrad(uWords, q + vec2(0., e/14.*S.y), g, h).r - c)*.035/e; return vec4(c, d, 1.)*vec4(vec3(k == 1. ? uLit : 1.), 1.); }
#ifdef MARK
// The ceiling of the hall, the scene above each writing, and over each door the sun from its first thin edge to its eclipse. x = depth, yz = slope along the wall and up, w = light coming out of it.
vec4 above(vec3 p, vec3 dx, vec3 dy){ vec4 o = vec4(0.); float m = max(length(dx), length(dy)); if (p.y > 51.5) { float c = textureGrad(uLore, vec2(p.x/72. + .5, .75 - p.z/144.), vec2(m/72., 0.), vec2(0., m/144.)).r*step(length(p.xz), 34.); o = vec4(min(c, .7), 0., 0., smoothstep(.72, 1., c)); }
  else if (p.z < 1.5 && p.y > 15.4 && p.y < 23.) { float t = atan(p.x, -p.z), g = (t + PI*.5)/(PI/9.);
    if (p.y < 17.75) { float k = floor(g), u = (g - k - .5)*(PI/9.)*4.8 + .5, v = (p.y - 15.5)/2.2; if (u > .004 && u < .996 && v > .01 && v < .99 && k > -1. && k < 9.) o = vec4(cutout(vec2((mod(k, 2.) + u)*.5, 1. - (2048. + floor(k*.5)*230. + (1. - v)*225.)/4096.), vec2(20., 40.05), m), 0.); }
    else { float i = floor(g + .5), x = (g - i)*(PI/9.)*48., y = p.y - 21.6, r = length(vec2(x, y)); if (r < 1.35 && i > -1. && i < 10.) { float c = ink(r - .92, .05, m), h = sqrt(max(0., .5184 - y*y));
  if (i > 8.5) { float a = atan(y, x)*32./(2.*PI); c = max(c, ink(r - .62, .05, m)); c = max(c, ink((fract(a) - .5)*2.*PI*r/32., .035, m)*step(1.0, r)*step(r, 1.26)); } else c = max(c, step(r, .72)*clamp((x - cos(PI*(i + .6)/8.8)*h)/m + .5, 0., 1.)*.9); o.x = c; } } } return o; }
#endif
#endif
// Inside a room: its seal over the door, and the days between its photographs scratched beside it.
#if defined(MARK) && !defined(HALL)
vec3 marks(vec3 p, vec3 n, vec3 dx, vec3 dy, float worn){ float m = max(length(dx), length(dy)), near = 1. - smoothstep(34., 43., length(p - uEye)); if (near <= 0.) return vec3(0.); worn *= near;
  if (n.z < -.9 && p.z > -.08) { float u = -p.x, s = uMark.w; vec2 q = vec2(u, p.y - 20.9 - s*.5)/s; if (s > 0. && max(abs(q.x), abs(q.y)) < .495) { float i = uMark.x; return cutout(vec2((mod(i, 5.) + .5 + q.x)*409./2048., 1. - (3204. + (floor(i/5.) + .5 - q.y)*409.)/4096.), vec2(2048., 4096.)/409.*s, m)*vec3(mix(.55, 1., worn), 1., 1.)*near; }
    vec2 t = vec2((u + 8.6)/5.8, (p.y - 1.05)/1.274); if (max(abs(t.x - .5), abs(t.y - .5)) < .495) return cutout(vec2(.5 + t.x*.5, 1. - (3193. - t.y*225.)/4096.), vec2(2048., 4096.)/1024.*5.8, m)*vec3(mix(.7, 1., worn), 1., 1.)*near;      // the name of the exhibition
    float rows = ceil(uDays/50.), x = (u - 2.7)/.46, y = (1.15 + rows*.52 - p.y)/.52; if (x < 0. || x > 10. || y < 0. || y > rows) return vec3(0.); vec2 c = floor(vec2(x, y)), f = vec2(x, y) - c; float left = uDays - (c.y*10. + c.x)*5., o = 0.; vec4 j = texture2D(uNoise, c*vec2(.137, .071) + uMark.x*.031) - .5;
    for (int i = 0; i < 4; i++) if (float(i) < left) { float l = .14 + .19*float(i) + j[i]*.10; o = max(o, ink((f.x - l - (f.y - .5)*j[(i + 1) & 3]*.22)*.46, .021, m)*step(.10 + .12*abs(j[(i + 2) & 3]), f.y)*step(f.y, .86 + .12*j[i])); } if (left > 4.5) o = max(o, ink((f.y - .74 + (f.x - .05)*(.62 + .5*j.x))*.44, .021, m)*step(.03, f.x)*step(f.x, .86)); return vec3(o*mix(.5, 1., worn)*near, 0., 0.); }
  return vec3(0.); }
#endif
void main(){
#ifdef PLAIN
  if (vP.y < uClipY) discard;
#endif
#ifdef SILL
  { float a = clamp(floor((atan(vP.x, -vP.z) + 1.5707963)/(.34906585) + .5), 0., 9.)*.34906585 - 1.5707963; if (dot(vP.xz, vec2(sin(a), -cos(a))) > SILL) discard; }   // the hall's water ends where a room's own floor begins
#endif
  vec3 n = normalize(vN), v = uEye - vP; float D = length(v); v /= D; int m = int(vM.x + .5); 
#ifdef HALL
  vec4 T = thrown(vP, dot(n, v) < 0. ? -n : n); T.rgb *= uDim; if (m == 5) { gl_FragColor = vec4(look(air(vL.rgb, vP))*(1. - T.w*.96) + T.rgb*.5, 1.); return; }      // the glass under the dome
  float dusk = vP.y > 51.5 ? 0. : smoothstep(uTop.x, uTop.y, vP.y)*.985;
#else
  float dusk = smoothstep(uTop.x, uTop.y, vP.y)*.985 - uLift.z*smoothstep(uLift.x, uLift.y, vP.y);      // the eye opens a little when it looks up
#endif
  vec3 E = max(vL.rgb, 0.)*(1. - dusk); float see = clamp(vL.a, 0., 1.), tone = vM.y; vec3 dx = dFdx(vP), dy = dFdy(vP);
  vec3 key = vec3(0.); float big = texture2D(uNoise, vec2(vP.x + vP.z*.7, vP.y)*.021).r, run = texture2D(uNoise, vec2((vP.x + vP.z)*.33, vP.y*.016)).g, fine = texture2D(uNoise, vP.xz*.35 + vP.y*.21).b, rough = .7, alb, F0 = .04, bump = 1.; vec3 nb = n, c;
#ifdef FLOOR
  float nv = max(dot(n, v), 0.); vec2 s = gl_FragCoord.xy/uRes;
  if (m == 2) {      // still water: the room upside down, moved by slow ripples
    vec2 u = vP.xz*.09, x = vP.xz*.31; vec2 r = texture2D(uNoise, u + uTime*vec2(.006, .004)).rg + .6*texture2D(uNoise, x - uTime*vec2(.011, .013)).ba - .8; r *= uRip*(.35 + .65*exp(-D*.02)); vec3 q = textureLod(uMirror, clamp(s + vec2(r.x*.022, -abs(r.y)*.13), .002, .998), .6 + .8*smoothstep(10., 60., D)).rgb; float F = clamp(.34 + .66*pow(1. - nv, 2.2), 0., .94); gl_FragColor = vec4(q*F*uDim + look(air(E*.02, vP))*(1. - F), 1.); return; }
  vec4 t = tri(uPave, vP/4.8, n, dx/4.8, dy/4.8); nb = normalize(n + t.xyz*1.6); alb = .40*t.w*tone*(.6 + .7*big); float wet = smoothstep(.40, .62, texture2D(uNoise, vP.xz*.037).r*.65 + texture2D(uNoise, vP.xz*.13).g*.35 + (.45 - t.w)*.35), k = clamp(mix(.10, .52, wet) + .62*pow(1. - nv, 3.), 0., .9);
  c = E*alb*(1. - .5*wet); vec3 q = textureLod(uMirror, clamp(s + t.xz*mix(.05, .006, wet) + (texture2D(uNoise, vP.xz*.8 + uTime*.01).rg - .5)*.004*uRip, .002, .998), mix(3.6, .7, wet)).rgb; gl_FragColor = vec4(min(look(air(c, vP)) + q*k*uDim, 1.), 1.);
#else
#ifdef PLAIN
  alb = m == 0 ? .42*tone*mix(.55, 1.25, big) : m == 1 ? .28*tone : m == 3 ? .022*(.6 + big) : m == 4 ? .78*tone : m == 5 ? .10 : .60*tone; 
#ifdef HALL
  if (m > 6) { vec3 p = m == 8 ? (uFall*vec4(vP, 1.)).xyz : vP - vec3(0., 6., -24.), g = m == 8 ? mat3(uFall)*n : n; alb = .85*tone*mix(.75, 1.15, big)*carve(p, g).w; E += LAMP*max(dot(n, LFROM), 0.) + vec3(.030, .017, .007)*ember; }
#ifdef MARK
  if (m <= 6 && vP.y > 51.5) { vec4 k = above(vP, dx, dy); E += (vec3(.030, .029, .027)*k.x + vec3(.22, .13, .06)*k.w)/alb; }
#endif
#endif
  gl_FragColor = vec4(look(air(E*alb, vP)), 1.);
#ifdef HALL
  gl_FragColor.rgb = gl_FragColor.rgb*(1. - T.w*.96) + T.rgb*mix(.80, 1.10, big);
#endif
  return;
#endif
  vec4 t = vec4(0., 0., 0., .7); vec3 q = vP/3.6;
  if (m == 0) { t = tri(uStone, q, n, dx/3.6, dy/3.6); alb = .60*t.w*tone*mix(.55, 1.25, big)*(1. - .30*smoothstep(.42, .80, run)*(1. - abs(n.y))); rough = .62 - .22*smoothstep(.5, .7, run); nb = normalize(n + t.xyz*1.9);
#ifdef HALL
    if (length(vP.xz) < 49. || vP.z > 0.) { vec4 k = words(vP, dx, dy); if (vP.z > 1.4 && vP.x < 0.) { vec2 o = vP.yz - vec2(5.5, 9.6); key = LAMP*.2*exp(-dot(o, o)*.022); } if (k.w > 0.) { vec3 along = normalize(vec3(n.z, 0., -n.x)); float worn = mix(1., smoothstep(.30, .60, big*.6 + fine*.4), .45*smoothstep(5.6, 9., vP.y)), cut = smoothstep(.12, .7, k.x)*worn; vec3 slope = along*k.y + vec3(0., k.z, 0.); nb = normalize(nb + slope*1.2); alb = mix(alb, 1.75, cut); rough = mix(rough, .8, cut); key += vec3(.0135, .0130, .0122)*cut*smoothstep(15., 5., vP.y); }
#ifdef MARK
      else if (vP.y > 15.4) { k = above(vP, dx, dy); float worn = mix(.45, 1., smoothstep(.25, .6, big*.6 + fine*.4)), cut = smoothstep(.06, .7, k.x)*worn; vec3 along = normalize(vec3(n.z, 0., -n.x)); nb = normalize(nb + (along*k.y + vec3(0., k.z, 0.))*1.2); bool roof = vP.y > 51.5; alb = mix(alb, 1.5, max(cut, k.w)); key += vec3(.0088, .0085, .0080)*cut*(roof ? 3.4 : 1.) + vec3(.150, .088, .040)*k.w; }
#endif
    }
#elif defined(MARK)
    { vec3 k = marks(vP, n, dx, dy, smoothstep(.25, .6, big*.6 + fine*.4)); if (k.x > 0.) { nb = normalize(nb + (vec3(-1., 0., 0.)*k.y + vec3(0., k.z, 0.))*1.2); alb = mix(alb, min(1.3, alb*3.4 + .2), smoothstep(.06, .7, k.x)*.8); } }
#endif
  }
  else if (m == 1) { t = tri(uPave, vP/4.8, n, dx/4.8, dy/4.8); alb = .40*t.w*tone; rough = .35; nb = normalize(n + t.xyz*1.6); }
  else if (m == 3) { alb = .022*(.6 + big); rough = .20 + .22*fine; F0 = .16; nb = normalize(n + (texture2D(uNoise, vec2(vP.x + vP.z, vP.y)*1.7).rgb - .5)*.05); }
  else if (m == 4) { t = tri(uStone, q*.8, n, dx*.8/3.6, dy*.8/3.6); alb = .80*tone*mix(.90, 1.06, t.w)*mix(.93, 1.05, big); rough = .55; nb = normalize(n + t.xyz*.38);
#if defined(MARK) && !defined(HALL)
    vec3 k = marks(vP, n, dx, dy, smoothstep(.25, .6, big*.6 + fine*.4)); if (k.x > 0.) { nb = normalize(nb + (vec3(-1., 0., 0.)*k.y + vec3(0., k.z, 0.))*1.2); alb *= 1. - .62*smoothstep(.06, .7, k.x); }
#endif
  }
  else if (m == 5) { t = tri(uStone, q*1.7, n, dx*1.7/3.6, dy*1.7/3.6); alb = .15*t.w*mix(.5, 1.3, fine); rough = .9; nb = normalize(n + (t.xyz*1.6 + (texture2D(uNoise, vP.xz*.9).rgb - .5)*.35)*exp(-D*.06)); }
#ifdef HALL
  else if (m > 6) { bool down = m == 8; vec3 p = down ? (uFall*vec4(vP, 1.)).xyz : vP - vec3(0., 6., -24.), g = down ? mat3(uFall)*n : n; vec4 k = carve(p, g); if (down) k.xyz = k.xyz*mat3(uFall); vec2 st = abs(g.z) > .7 ? p.xy : vec2(p.z, atan(p.y, abs(p.x))*23.6); vec3 gr = texture2D(uNoise, st*.31).rgb*.5 + texture2D(uNoise, st*1.37).gbr*.32 + texture2D(uNoise, st*4.9).brg*.18; gr = mix(gr, vec3(.5), smoothstep(14., 40., D)); t = vec4((gr.rgb - .5)*.34, .72 + (gr.g - .5)*.75);
    float damp = smoothstep(2.4, .1, vP.y + big*1.2 - .6); alb = 1.25*t.w*tone*mix(.75, 1.15, big)*mix(.45, 1.05, k.w)*(1. - .45*damp); rough = mix(.62, .34, damp); nb = normalize(n + k.xyz*1.15 + t.xyz*.9); E *= mix(.35, 1., k.w); key = LAMP*max(dot(nb, LFROM), 0.)*k.w*mix(1., .35, smoothstep(14., 34., vP.y)); }
#endif
  else { float w = texture2D(uNoise, vec2((vP.x + vP.z)*2.6, vP.y*.10)).a - .5; alb = .62*tone*(1. + w*.22); rough = .8; nb = normalize(n + vec3(w, 0., -w)*.22); }
  vec3 L; if (uHas > .5) { vec3 e = vP - uHC; L = normalize(uHC + uHR*clamp(dot(e, uHR)/dot(uHR, uHR), -.7, .7) + uHU*clamp(dot(e, uHU)/dot(uHU, uHU), -.7, .7) - vP); }
  else { vec3 h = vec3(1.4, 0., 0.); vec3 o = vP + n*1.5; const vec3 W = vec3(.33); L = normalize(vec3(dot(airAt(o + h.xyy), W) - dot(airAt(o - h.xyy), W), .0001, dot(airAt(o + h.yyx), W) - dot(airAt(o - h.yyx), W)) + n*1e-4); see = .7; }
  float g = max(dot(n, L), .14); bump = mix(1., clamp(max(dot(nb, L), 0.)/g, .15, 2.4), see*.85*exp(-D*.012)); float nv = max(dot(nb, v), 0.); float F = (F0 + (1. - F0)*pow(1. - nv, 5.))*(1. - rough*.75)*(1. - smoothstep(uTop.x, uTop.y, vP.y));
#ifdef HALL
  if (m > 6) key += vec3(.036, .0195, .0075)*ember*(.80 + .20*sin(uTime*.45 + vP.x*.12 + vP.y*.09));      // something inside the stone is still warm
#endif
  c = (E*bump + key)*alb + photo(vP, reflect(-v, nb), rough)*F*see; gl_FragColor = vec4(look(air(c, vP)), 1.);
#ifdef HALL
  gl_FragColor.rgb = gl_FragColor.rgb*(1. - T.w*.96) + T.rgb*mix(.72, 1.12, big)*(m > 6 ? .22 + .95*t.w*mix(.4, 1., bump) : .22 + 1.15*t.w);
#endif
#endif
}`
export const PHOTO_V = /* glsl */`uniform vec3 uC, uR, uU; varying vec2 q; varying vec3 vP; void main(){ q = uv; vP = uC + uR*position.x*2. + uU*position.y*2.; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
// The photograph itself: its own pixels, nothing added.
export const PHOTO_F = /* glsl */`precision highp float; uniform sampler2D uMap, uF[6]; uniform vec4 uRect[6]; uniform vec2 uGrid, uPx; uniform float uShow, uClipY, uOver, uMix; varying vec2 q; varying vec3 vP;
void main(){ if (vP.y < uClipY) discard; vec2 dx = dFdx(q), dy = dFdy(q); float far = log2(max(length(dx*uPx), length(dy*uPx))), k = uMix*(1. - smoothstep(2., 2.8, far)); vec3 c = k < 1. ? textureGrad(uMap, q, dx, dy).rgb : vec3(0.);
  if (k > 0.) { vec2 t = min(floor(clamp(q, 0., .99999)*uGrid), uGrid - 1.); int i = int(t.x + t.y*uGrid.x + .5); vec4 r = uRect[i]; vec2 p = (q - r.xy)/r.zw; dx /= r.zw; dy /= r.zw; vec3 f = i == 0 ? textureGrad(uF[0], p, dx, dy).rgb : i == 1 ? textureGrad(uF[1], p, dx, dy).rgb : i == 2 ? textureGrad(uF[2], p, dx, dy).rgb : i == 3 ? textureGrad(uF[3], p, dx, dy).rgb : i == 4 ? textureGrad(uF[4], p, dx, dy).rgb : textureGrad(uF[5], p, dx, dy).rgb; c = mix(c, f, k); }
  gl_FragColor = vec4(c*uShow, uOver); }`
export const BLADE_V = /* glsl */`precision highp float; precision highp sampler3D; uniform sampler3D uAir; uniform vec3 uEye, uLo, uSz, uHC; uniform float uTime; vec3 airAt(vec3 p){ return texture(uAir, (p - uLo)/uSz).rgb; }
attribute vec4 a; attribute vec2 b; varying vec3 vC, vP; void main(){ float t = position.y, h = a.w, w = .019*(1. - t*t)*(.8 + .5*b.y), g = sin(uTime*.9 + a.x*.31 + a.z*.23)*.5 + .5*sin(uTime*2.1 + a.x*.9), l = t*t*h*(b.y*.75 + g*.07); vec2 s = vec2(cos(b.x), sin(b.x)); float far = clamp(length(a.xz - uEye.xz)*.05, 1., 4.);
  vP = a.xyz + vec3(s.x*position.x*w*far - s.y*l, t*h*(1. - .2*b.y*t), s.y*position.x*w*far + s.x*l); vec3 sun = normalize(uHC - vP), eye = normalize(vP - uEye); vC = airAt(vP + vec3(0., .4, 0.))*(.03 + .12*t*t + .55*t*t*pow(max(dot(sun, eye), 0.), 10.)); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const BLADE_F = COMMON + /* glsl */`varying vec3 vC, vP; void main(){ gl_FragColor = vec4(look(air(vC, vP)), 1.); }`
export const CARD_V = /* glsl */`attribute vec3 a, b; varying vec2 q; varying vec3 vP; void main(){ q = uv; float w = position.x*.5592*b.y; vP = vec3(a.x + cos(b.x)*w, a.y + uv.y*1.1*b.z, a.z - sin(b.x)*w); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const CARD_F = COMMON + /* glsl */`uniform sampler2D uIron; varying vec2 q; varying vec3 vP; void main(){ if (vP.y < uClipY) discard; float a = texture2D(uIron, q, -1.).r; a = smoothstep(.25, .6, a); if (a < .1) discard; gl_FragColor = vec4(look(air(airAt(vP)*.16, vP)), a); }`
export const BIRD_V = /* glsl */`attribute vec4 a, b; uniform float uTime; uniform vec3 uBox; varying vec3 vP; void main(){ float ph = a.w*6.283, r = 7. + 22.*b.x, sp = (.09 + .06*b.y)*(b.z > .35 ? 1. : -1.), t = ph + uTime*sp; vec3 c = vec3((a.x - .5)*uBox.x*.9 + cos(t)*r*.6, 6.5 + a.y*uBox.y + sin(t*2.3 + ph)*1.3, -uBox.z*(.18 + .66*a.z) + sin(t)*r); vec3 f = normalize(vec3(-sin(t)*.6, .12*cos(t*2.3 + ph), cos(t))*sign(sp)), s = normalize(vec3(f.z, 0., -f.x)), u = cross(s, f);
  float glide = smoothstep(-.2, .5, sin(uTime*.37 + ph*3.)), k = sin(uTime*(8. + 3.*b.w) + ph*9.)*mix(.75, .10, glide) + .12, w = position.x, S = .8 + .5*b.w; vec3 p = (f*position.z + s*w*cos(k*abs(w)*1.3) + u*abs(w)*sin(k)*.9)*S; vP = c + p; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const BIRD_F = COMMON + /* glsl */`varying vec3 vP; void main(){ if (vP.y < uClipY) discard; gl_FragColor = vec4(look(air(vec3(.0004), vP)), 1.); }`
export const QUAD_V = 'varying vec2 q; void main(){ q = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }'
export const PICK_F = 'precision highp float; uniform sampler2D uS; uniform vec2 uPx; varying vec2 q; void main(){ vec3 a = vec3(0.); for (int i = 0; i < 4; i++) { vec3 c = texture2D(uS, q + (vec2(i & 1, i >> 1) - .5)*2.*uPx).rgb; a += c*smoothstep(.45, 1., max(c.r, max(c.g, c.b))); } gl_FragColor = vec4(a/4., 1.); }'
export const DOWN_F = 'precision highp float; uniform sampler2D uS; uniform vec2 uPx; varying vec2 q; void main(){ vec3 c = texture2D(uS, q).rgb*4.; for (int i = 0; i < 4; i++) c += texture2D(uS, q + (vec2(i & 1, i >> 1) - .5)*2.*uPx).rgb; gl_FragColor = vec4(c/8., 1.); }'
export const UP_F = 'precision highp float; uniform sampler2D uS; uniform vec2 uPx; varying vec2 q; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1)*2. - 1.; c += texture2D(uS, q + d*uPx*.5).rgb*2.; } c += texture2D(uS, q + vec2(uPx.x, 0.)).rgb + texture2D(uS, q - vec2(uPx.x, 0.)).rgb + texture2D(uS, q + vec2(0., uPx.y)).rgb + texture2D(uS, q - vec2(0., uPx.y)).rgb; gl_FragColor = vec4(c/12., 1.); }'
export const PRINT_F = /* glsl */`precision highp float; uniform sampler2D uS, uB, uBack; uniform float uTime, uGlow, uGrain, uSoft; uniform vec3 uShade; uniform sampler2D uRingT; uniform vec4 uRing; uniform vec2 uRingO; varying vec2 q; float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y)*a.z); }
vec3 enc(vec3 c){ c = clamp(c, 0., 1.); return mix(1.055*pow(c, vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); }
void main(){ vec4 c = texture2D(uS, q); float w = c.a; if (uSoft > 0.) c.rgb = mix(c.rgb, texture2D(uBack, q).rgb, uSoft*w); vec3 b = texture2D(uB, q).rgb*uGlow*w, x = 1. - (1. - c.rgb)*(1. - min(b, .9)); vec2 v = q - .5; x *= 1. - dot(v, v)*.5*w;
  // the room, never the photograph, goes dark behind the story: x = where the writing ends, y = 1 on a tall screen (the story is below), z = how much
  if (uShade.z > 0.) { float a = uShade.y > .5 ? 1. - smoothstep(uShade.x, uShade.x + .22, q.y) : max(1. - smoothstep(uShade.x*.8, uShade.x*2., q.x), .85*(1. - smoothstep(.06, .2, q.y))); x *= 1. - uShade.z*a*w; }
  x = enc(x); float f = floor(uTime*18.), l = dot(x, vec3(.33)); x += (h(gl_FragCoord.xy + f*7.3) - .5)*uGrain*w*(.25 + 1.6*l*(1. - l)) + (ign(gl_FragCoord.xy + 5.) - .5)/255.*w;
  // the pointer while walking: the broken ring at the centre, turning the colours under it inside out. uRing = place, size, angle; uRingO = how visible, how open
  if (uRingO.x > .001) { vec2 d = (gl_FragCoord.xy - uRing.xy)/uRing.z; if (dot(d, d) < 1.) { float s = sin(uRing.w), k = cos(uRing.w); vec2 r = vec2(k*d.x - s*d.y, s*d.x + k*d.y)*.5 + .5; float a = textureLod(uRingT, vec2(r.x*.5, r.y), log2(max(1., 256./uRing.z))).r + uRingO.y*textureLod(uRingT, vec2(r.x*.5 + .5, r.y), log2(max(1., 256./uRing.z))).r + clamp((mix(.074, .041, uRingO.y) - length(d))*uRing.z + .5, 0., 1.); x = mix(x, 1. - x, min(a, 1.)*uRingO.x); } }
  gl_FragColor = vec4(x, 1.); }`
