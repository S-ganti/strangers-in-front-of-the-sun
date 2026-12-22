// Shader code shared by everything that stands in a world.
export const COMMON = /* glsl */`
uniform vec3 uEye, uSunD, uSunC, uTop, uHor, uGlow, uLow, uDiscC, uOrbC, uBox0, uBox1; uniform vec4 uDisc, uFog, uOrb; uniform float uTime, uFlip, uClear;
uniform sampler2D uNoise, uShadow; uniform highp sampler3D uPr0, uPr1; uniform mat4 uShadowM; uniform vec2 uShadowK;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 skyBase(vec3 d){ vec3 c = d.y > 0. ? mix(uHor, uTop, pow(d.y, .45)) : mix(uHor, uLow, min(1., pow(-d.y, .3)*1.4)); float g = max(0., dot(d, uSunD)); return c + uGlow*(pow(g, 6.)*.5 + pow(g, 40.)); }
vec3 fogC(vec3 d){ d.y = max(d.y, 0.)*.5 + .015; d = normalize(d); float g = max(0., dot(d, uSunD)); return mix(uHor, uTop, pow(d.y, .45)) + uGlow*(pow(g, 6.)*.34 + pow(g, 40.)*.30); }
float haze(vec3 p, float D){ float h = uFog.y > 0. ? exp(-max(0., min(p.y, uEye.y) - 2.)*uFog.y) : 1.; return 1. - exp(-uFog.x*h*max(0., D - uClear)); }
// Light from every direction at once, as the baker measured it.
vec3 probe(vec3 p, vec3 n){ vec3 q = clamp((p - uBox0)/(uBox1 - uBox0), .5/vec3(40., 24., 128.), 1. - .5/vec3(40., 24., 128.)); vec3 c = texture(uPr0, q).rgb, d = texture(uPr1, q).rgb*4. - 2.; return c*max(.12, 1. + dot(d, n)); }
float lit(vec3 p){ vec4 q = uShadowM*vec4(p, 1.); vec3 s = q.xyz*.5 + .5; if (any(lessThan(s, vec3(0.))) || any(greaterThan(s, vec3(1.)))) return 1.; return step(s.z - .0004, textureLod(uShadow, s.xy, 0.).r); }
// Soft shadow: look for what is in the way, then blur by how far away it is.
float soft1(vec3 p, vec3 n, float seed){
  vec4 q = uShadowM*vec4(p + n*.10, 1.); vec3 s = q.xyz*.5 + .5; if (any(lessThan(s, vec3(.002))) || any(greaterThan(s, vec3(.998)))) return 1.;
  float a = seed*6.283, b = 0., w = 0.; float z = s.z - .00022;
  // The surface itself is sloped as the light sees it; follow that slope or it shadows itself.
  vec3 t1 = normalize(cross(n, abs(n.y) > .7 ? vec3(1., 0., 0.) : vec3(0., 1., 0.))), t2 = cross(n, t1), s1 = mat3(uShadowM)*t1, s2 = mat3(uShadowM)*t2; float dt = s1.x*s2.y - s1.y*s2.x; vec2 g = abs(dt) < 1e-9 ? vec2(0.) : vec2(s2.y*s1.z - s1.y*s2.z, s1.x*s2.z - s2.x*s1.z)/dt; g = clamp(g, -3., 3.);
  for (int i = 0; i < 5; i++) { float r = sqrt((float(i) + .5)/5.)*uShadowK.x*2.2, t = a + float(i)*2.4; vec2 o = r*vec2(cos(t), sin(t)); float d = textureLod(uShadow, s.xy + o, 0.).r - dot(g, o); if (d < z) { b += d; w += 1.; } }
  if (w < .5) return 1.; float rad = clamp((z - b/w)*uShadowK.y, .35/4096., uShadowK.x*3.2), l = 0.;
  for (int i = 0; i < 9; i++) { float r = sqrt((float(i) + .5)/9.)*rad, t = a + float(i)*2.4; vec2 o = r*vec2(cos(t), sin(t)); l += step(z, textureLod(uShadow, s.xy + o, 0.).r - dot(g, o)); } return l/9.;
}
// Four neighbouring pixels each look in different places and then share what they saw: thirty-six samples for the price of nine.
float soft(vec3 p, vec3 n, vec2 f){ vec2 k = mod(floor(f), 2.); float l = soft1(p, n, ign(floor(f*.5)) + (k.x + 2.*k.y)*.25); l += dFdx(l)*(.5 - k.x); l += dFdy(l)*(.5 - k.y); return clamp(l, 0., 1.); }
// Far away a quarter of the work is enough: one look each, shared between four.
float afar(vec3 p, vec3 n, vec2 f){ vec2 k = mod(floor(f), 2.); float l = lit(p + n*.35 + (vec3(ign(floor(f*.5)), ign(floor(f*.5) + 7.), 0.) - .5)*.25 + vec3(k - .5, k.x - .5)*.3); l += dFdx(l)*(.5 - k.x); l += dFdy(l)*(.5 - k.y); return clamp(l, 0., 1.); }
vec3 orb(vec3 p, vec3 n){ vec3 d = uOrb.xyz - p; float r = dot(d, d); return uOrbC*uOrb.w*max(0., dot(n, d)/sqrt(r)*.7 + .3)/(1.2 + r)*exp(-r*.0016); }
vec3 bump(vec3 p, vec3 n, float h){ vec3 dx = dFdx(p), dy = dFdy(p), a = cross(dy, n), b = cross(n, dx); float k = dot(dx, a); vec3 g = sign(k)*(dFdx(h)*a + dFdy(h)*b)/max(abs(k), 1e-12); float fp = dot(dx, dx) + dot(dy, dy); g /= 1. + fp*90.; g *= min(1., .8/(length(g) + 1e-6)); return normalize(n - g); }
vec4 air(vec3 c, vec3 p){ vec3 d = p - uEye; float D = length(d); return vec4(mix(c, fogC(d/D), haze(p, D)), 0.); }`

export const SOLID_V = /* glsl */`attribute vec4 col; varying vec3 vP, vN; varying vec4 vC; void main(){ vP = position; vN = normal; vC = col; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }`
export const SOLID_F = COMMON + /* glsl */`
varying vec3 vP, vN; varying vec4 vC;
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5453); }
void main(){
  if (uFlip > .5 && vP.y < .06) discard; vec3 V = uEye - vP; float D = length(V); V /= D; vec3 N = normalize(vN), G = N; if (dot(N, V) < 0.) { N = -N; G = N; }
  int id = int(vC.a*255./32. + .5); vec3 a = vC.rgb*vC.rgb, em = vec3(0.); float gloss = 0., near = exp(-D*.012);
  vec2 q = abs(N.y) > .6 ? vP.xz : abs(N.x) > abs(N.z) ? vP.zy : vP.xy; vec4 n0 = texture2D(uNoise, q*.013), n1 = texture2D(uNoise, q*.071 + n0.xy*.04);
#ifndef MIRROR
  vec4 n2 = texture2D(uNoise, q*.43 + n1.xy*.03);
  if (id == 0) { vec2 g = q/vec2(4.2, 2.8) + vec2(.5, 0.), f = abs(fract(g) - .5), w = fwidth(g) + .004; float seam = max(smoothstep(.5 - w.x*1.4, .5, f.x), smoothstep(.5 - w.y*1.4, .5, f.y)); float run = texture2D(uNoise, vec2(q.x*.21, q.y*.009)).b; a *= .72 + .36*n1.r + .22*(n2.g - .5) - .30*smoothstep(.52, .8, run); a *= 1. - .45*seam*near; a *= .92 + .16*hash(floor(g)); N = bump(vP, N, (n2.r*.05 + n1.g*.10 - seam*.05)*near); }
  else if (id == 1) { float r = smoothstep(.44, .72, n1.r*.65 + n2.g*.35); a = mix(a, vec3(.20, .070, .022)*(.5 + n2.b), r*.62); vec2 g = q/vec2(7., 3.4), f = abs(fract(g) - .5), w = fwidth(g) + .002; a *= 1. - .4*max(smoothstep(.5 - w.x*1.5, .5, f.x), smoothstep(.5 - w.y*1.5, .5, f.y))*near; N = bump(vP, N, (n2.r*.05 + r*.06)*near); gloss = .22*(1. - r); }
  else if (id == 2) { vec2 u = abs(G.y) > .7 ? vec2(vP.x*.36 + n0.r, vP.z*.045) : vec2((vP.x + vP.z)*.36 + n0.r, vP.y*.035); float h = texture2D(uNoise, u).r*.6 + texture2D(uNoise, u*vec2(1.9, 2.3)).g*.4; h = abs(h - .5)*2.; h = smoothstep(.0, .55, h); a *= .55 + .85*h; float moss = smoothstep(.1, .8, G.y + n1.g*.7 - .35)*smoothstep(30., 0., vP.y); a = mix(a, vec3(.055, .062, .014), moss*.55*step(.001, uFog.y - .011)); N = bump(vP, N, h*.07*near); }
  else if (id == 3) { a *= .55 + .9*n1.r; a = mix(a, vec3(.075, .070, .016), smoothstep(.45, .7, n1.g + (n2.r - .5)*.5)*.7); a = mix(a, vec3(.10, .055, .014), smoothstep(.58, .66, n2.b)*.7); a *= mix(.35, 1., smoothstep(-.1, .9, vP.y)); N = bump(vP, N, (n2.g*.22 + n1.b*.5)*near); }
  else if (id == 6) { a *= .6 + .7*n1.r; N = bump(vP, N, n2.r*.03*near); gloss = .55*smoothstep(.35, .7, n1.g + .15); }
#endif
  if (id == 4) { // a thousand windows; a few people still up
    vec2 g = q/vec2(1.9, 3.3), c = floor(g), f = fract(g); float w = fwidth(g.x) + fwidth(g.y), k = hash(c), floorLit = step(.90, hash(vec2(c.y, floor(c.x/14.) + 2.))), on = max(step(.52 + .62*texture2D(uNoise, c*vec2(.011, .019)).r, k), floorLit*step(.12, k)), fl = hash(vec2(c.y, 3.)); vec2 b = smoothstep(vec2(.16, .18), vec2(.16, .18) + w, f)*smoothstep(vec2(.16, .24), vec2(.16, .24) + w, 1. - f); float win = b.x*b.y*clamp(1.6 - w, 0., 1.);
    vec3 hue = mix(vec3(1., .50, .16), hash(c + 7.) < .16 ? vec3(.35, .75, 1.) : vec3(1., .72, .38), hash(c + 3.)); em = hue*on*win*(.22 + 1.7*pow(hash(c + 11.), 4.))*(1. - .35*step(f.y, .45)*hash(c + 5.))*(abs(N.y) > .5 ? 0. : 1.); em += hue*.05*smoothstep(.6, 2.2, w)*.6; a *= .55 + .45*smoothstep(.0, .10, f.y)*smoothstep(.0, .07, f.x); a = mix(a*1.6*(.7 + .5*n1.r), a*.35, win); gloss = .5*win; }
  if (id == 5) { gl_FragColor = vec4(a*(7. + 3.*sin(uTime*1.7 + vP.x*3. + vP.z)), 0.); gl_FragColor = air(gl_FragColor.rgb, vP); return; }
  vec3 L = probe(vP + G*1.6, N); float nl = dot(N, uSunD), sh = 0.;
#ifndef MIRROR
  float shN = 1., shF = 1.; if (D < 95.) shN = soft(vP, G, gl_FragCoord.xy); if (D > 75.) shF = afar(vP, G, gl_FragCoord.xy);
#endif
  if (nl > 0. || gloss > 0.) sh =
#ifdef MIRROR
    lit(vP + G*.15);
#else
    mix(shN, shF, smoothstep(75., 95., D));
#endif
  L += uSunC*max(nl, 0.)*sh + orb(vP, N); vec3 c = a*L + em;
#ifndef MIRROR
  if (gloss > 0.) { vec3 H = normalize(V + uSunD), R = reflect(-V, N); float F = .04 + .96*pow(1. - max(dot(N, V), 0.), 5.); c += uSunC*sh*pow(max(dot(N, H), 0.), 90.)*gloss*2.2*max(nl, 0.) + fogC(R)*F*gloss*.9*clamp(.35 + L.g, 0., 1.); }
#endif
  gl_FragColor = air(c, vP);
}`
export const DEPTH_V = /* glsl */`void main(){ gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }`

// ------------------------------------------------ leaves: alpha-masked cards that let the sun through
export const LEAF_V = /* glsl */`attribute vec4 at; attribute vec3 rot; varying vec2 q; varying vec3 vP; varying float vR; uniform float uTime;
void main(){ q = uv; vR = rot.z; float s = at.w*rot.z; vec2 c = position.xy*s; float a = rot.x + .10*sin(uTime*.9 + at.x*.3), b = rot.y + .07*sin(uTime*1.3 + at.z*.4); vec3 u = vec3(cos(a), sin(b)*.4, sin(a)), v = normalize(vec3(sin(b)*.6, 1., cos(b)*.6)); vP = at.xyz + u*c.x + v*c.y; vP.x += .35*sin(uTime*.5 + at.z*.05 + at.y*.03); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const LEAF_F = COMMON + /* glsl */`uniform sampler2D uLeaf; varying vec2 q; varying vec3 vP; varying float vR;
void main(){ if (uFlip > .5 && vP.y < 0.) discard; vec4 t = texture2D(uLeaf, q); float D = length(uEye - vP); if (t.a < mix(.5, .26, clamp(D/160., 0., 1.))) discard; vec3 V = (vP - uEye)/D; vec3 a = mix(vec3(.17, .15, .022), vec3(.30, .20, .030), fract(vR*7.3))*(.5 + t.r); float s = lit(vP + uSunD*.6), g = max(0., dot(V, uSunD)); vec3 L = probe(vP, vec3(0., 1., 0.))*.8 + uSunC*s*(.30 + 1.5*pow(g, 5.)); gl_FragColor = air(a*L, vP); }`
export const LEAF_D = /* glsl */`uniform sampler2D uLeaf; varying vec2 q; void main(){ if (texture2D(uLeaf, q).a < .5) discard; gl_FragColor = vec4(1.); }`

// ------------------------------------------------ water: displaced by real waves, carried by a flow map, mirrored by a second camera
export const WAVES = /* glsl */`
vec3 wave(vec2 p, vec2 d, float L, float A, float t, inout vec2 g){ float k = 6.2832/L, w = sqrt(9.8*k)*t, f = k*dot(d, p) - w; g += d*k*A*cos(f); return vec3(d*A*.75*cos(f), A*sin(f)).xzy; }
vec3 swell(vec2 p, float t, out vec2 g){ g = vec2(0.); return wave(p, vec2(.18, .98), 64., .95, t, g) + wave(p, vec2(-.42, .91), 37., .52, t, g) + wave(p, vec2(.66, .75), 21., .27, t, g) + wave(p, vec2(-.86, .51), 11.5, .12, t, g); }`
export const WATER_V = WAVES + /* glsl */`uniform float uTime, uSwell; uniform vec3 uEye; varying vec3 vP; varying vec2 vG, vX;
void main(){ vec3 p = position; p.xz += floor(uEye.xz/8. + .5)*8.; vX = p.xz; vG = vec2(0.);
#ifdef SEA
  float far = exp(-length(p.xz - uEye.xz)*.0035), calm = mix(.45, 1., smoothstep(6., 50., abs(p.x))); vec2 g; vec3 w = swell(p.xz, uTime, g); p += w*far*calm; vG = g*far*calm; p.y -= .25;
#endif
  vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`
export const WATER_F = COMMON + /* glsl */`uniform sampler2D uMirror, uFlow; uniform vec4 uFlowBox; uniform vec2 uRes; uniform float uSwellF; uniform vec3 uDeep; varying vec3 vP; varying vec2 vG, vX;
vec2 rip(vec2 p){ vec4 a = texture2D(uNoise, p*.045), b = texture2D(uNoise, p*.163 + .3), c = texture2D(uNoise, p*.61 + .7); return (a.rg - .5)*.9 + (b.gb - .5)*.65 + (c.br - .5)*.45; }
void main(){
  vec3 V = uEye - vP; float D = length(V); V /= D; vec2 f = vec2(0., .5), fu = (vX - uFlowBox.xy)/uFlowBox.zw; float edge = 0.; if (all(greaterThan(fu, vec2(0.))) && all(lessThan(fu, vec2(1.)))) { vec4 t = texture2D(uFlow, fu); f = t.rg*4. - 2.; edge = t.b; }
  // Two copies of the ripples slide along the flow map half a cycle apart, so the water runs round things and never jumps.
  float T = uTime*.32, a = fract(T), b = fract(T + .5), w = abs(1. - 2.*a); vec2 r = mix(rip(vX - f*a*3.1), rip(vX - f*b*3.1 + 11.3), w);
#ifdef SEA
  vec3 N = normalize(vec3(-vG.x - r.x*.55/(1. + D*.010), 1., -vG.y - r.y*.55/(1. + D*.010)));
#else
  vec3 N = normalize(vec3(-r.x*uSwellF, 1., -r.y*uSwellF));
#endif
  float F = .025 + .975*pow(1. - max(dot(N, V), .02), 5.); vec2 s = gl_FragCoord.xy/uRes; vec2 off = N.xz*vec2(.16, .30)/(1. + D*.012); vec3 m = vec3(0.); for (int i = 0; i < 4; i++) { float k = .55 + float(i)*.32; m += min(texture2D(uMirror, clamp(s + vec2(off.x*k, (abs(off.y)*.6 + off.y*.4)*k + float(i)*.004), .002, .998)).rgb, vec3(14.)); } m *= .25;
#ifdef STREET
  float n = texture2D(uNoise, vX*.045).r, n2 = texture2D(uNoise, vX*.9).g, wet = smoothstep(.36, .56, n + .06*sin(vX.x*.7)); vec3 al = vec3(.016, .017, .020)*(.6 + .8*n2); float lane = smoothstep(.10, .06, abs(abs(vX.x) - .0)) * step(.5, fract(vX.y*.09)); al += lane*.25*(.4 + n2); vec2 cell = floor(vX*1.6), rr = fract(vX*1.6) - .5; float ph = fract(uTime*1.1 + fract(sin(dot(cell, vec2(12.9, 78.2)))*4375.5)), ring = smoothstep(.07, .0, abs(length(rr) - ph*.45))*(1. - ph); m *= 1. + ring*.6;
  vec3 c = al*(probe(vP + vec3(0., 1.5, 0.), vec3(0., 1., 0.)) + uSunC*max(uSunD.y, 0.)*soft(vP, vec3(0., 1., 0.), gl_FragCoord.xy) + orb(vP, vec3(0., 1., 0.))); vec3 rough = texture2D(uMirror, clamp(vec2(s.x + (n2 - .5)*.05/(1. + D*.06), s.y + (n2 - .3)*.10/(1. + D*.06)), .002, .998)).rgb; c += mix(rough*.22, m*.85, wet)*mix(F, 1., .42);
#else
  vec3 deep = uDeep*(probe(vP + vec3(0., 2., 0.), vec3(0., 1., 0.)) + orb(vP, vec3(0., 1., 0.))*2.); float sh = lit(vP + vec3(0., .3, 0.)); vec3 c = mix(deep, m, F); vec3 H = normalize(V + uSunD); c += uSunC*sh*pow(max(dot(N, H), 0.), 240.)*1.4;
  #ifdef SEA
  float crest = smoothstep(.42, .95, vP.y*.42 + r.x*.8 + r.y*.5), foam = max(crest*.55, edge*smoothstep(.30, .62, .5 + r.x + .35*sin(uTime*.9 + vX.y*.4)*.5)); float grain = texture2D(uNoise, vX*.7 - f*a*2.).b; foam *= smoothstep(.32, .62, grain); c = mix(c, vec3(.55)*(probe(vP + vec3(0., 2., 0.), vec3(0., 1., 0.)) + uSunC*.16*sh), clamp(foam, 0., 1.)*.8);
  #endif
#endif
  gl_FragColor = air(c, vP);
}`

export const SKY_V = /* glsl */`varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }`
export const SKY_F = COMMON + /* glsl */`uniform mat4 uInv; uniform float uCloud; varying vec2 q;
void main(){ vec4 p = uInv*vec4(q, 1., 1.); vec3 d = normalize(p.xyz/p.w - uEye), c = skyBase(d);
  if (uCloud > 0. && d.y > 0.) { vec2 u = d.xz/(d.y + .16); float n = texture2D(uNoise, u*.045 + uTime*.0006).r*.6 + texture2D(uNoise, u*vec2(.11, .19) - uTime*.001).g*.4; float k = smoothstep(.46, .78, n)*smoothstep(.0, .12, d.y)*uCloud; c = mix(c, c*.55 + uGlow*.35*pow(max(0., dot(d, uSunD)), 3.) + uHor*.12, k); }
  if (uDisc.w > 0.) { float a = acos(clamp(dot(d, uDisc.xyz), -1., 1.))/uDisc.w; vec3 t = d - uDisc.xyz; vec2 g = vec2(t.x, t.y)/uDisc.w; float gr = texture2D(uNoise, g*.55 + uTime*.002).r + .5*texture2D(uNoise, g*1.7 - uTime*.003).g; float e = smoothstep(1., .988, a); vec3 s = uDiscC*(.42 + .58*sqrt(max(0., 1. - a*a)))*(.72 + .42*gr)*mix(vec3(1., .42, .20), vec3(1.), smoothstep(-.02, .30, d.y)); c = mix(c, s, e) + uDiscC*.05*exp(-max(0., a - 1.)*3.2)*(1. - e); }
  gl_FragColor = vec4(c, 0.); }`

// ------------------------------------------------ people: figures cut out of the photographs, always seen against the light
export const PEOPLE_V = /* glsl */`attribute vec4 at; attribute vec4 cell; attribute float asp; uniform vec3 uEye, uFace; varying vec2 q; varying vec3 vP;
void main(){ vec2 f = uFace.y > .5 ? uFace.xz : uEye.xz - at.xz; f = normalize(f + 1e-4); vP = at.xyz + vec3(f.y, 0., -f.x)*position.x*at.w*asp + vec3(0., (position.y + .5)*at.w, 0.); q = mix(cell.xy, cell.zw, uv); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const PEOPLE_F = COMMON + /* glsl */`uniform sampler2D uFigs; varying vec2 q; varying vec3 vP; void main(){ if (uFlip > .5 && vP.y < 0.) discard; float m = texture2D(uFigs, q).r; if (m < .45) discard; if (length(vP - uEye) < 1.4 + 1.8*ign(gl_FragCoord.xy)) discard; float rim = 1. - smoothstep(.5, .95, m); vec3 d = normalize(vP - uEye); gl_FragColor = air(vec3(.010, .009, .009) + uSunC*.05*rim*exp(-length(vP - uEye)*.05)*pow(max(0., dot(d, uSunD)), 3.) + orb(vP, -d)*.010, vP); }`
export const PEOPLE_D = /* glsl */`uniform sampler2D uFigs; varying vec2 q; void main(){ if (texture2D(uFigs, q).r < .45) discard; gl_FragColor = vec4(1.); }`
// The one that follows: a figure as tall as the weather, only ever a darker place in the haze.
export const GIANT_F = COMMON + /* glsl */`uniform sampler2D uFigs; uniform vec4 uCell; uniform float uShow, uTone, uFade; varying vec2 q; varying vec3 vP; void main(){ vec2 u = mix(uCell.xy, uCell.zw, q); float m = textureLod(uFigs, u, 2.5).r; vec3 d = normalize(vP - uEye), c = fogC(d); float n = texture2D(uNoise, q*vec2(.5, .8) + uTime*.004).r; float k = smoothstep(.15, .7, m)*smoothstep(.0, uFade, q.y + (n - .5)*uFade*.8)*uShow; gl_FragColor = vec4(c*uTone, k*(uFade < .2 ? .99 : .86)); }`

// ------------------------------------------------ things in the air
export const AIR_V = /* glsl */`attribute vec4 seed; uniform vec3 uEye, uSpan; uniform float uTime, uKind, uPx, uFallS; varying vec4 vS; varying float vA; varying vec3 vP;
void main(){ vec3 s = seed.xyz*uSpan; float t = uTime; vec3 v = uKind < .5 ? vec3(.5, .9 + seed.w, .8) : uKind < 1.5 ? vec3(.35, -.12, .25) : vec3(1.1, -1.1 - seed.w, .7); s += v*t + vec3(sin(t*.7 + seed.w*40.), .5*sin(t*.9 + seed.x*30.), cos(t*.6 + seed.y*30.))*1.4; vec3 o = uEye - vec3(uSpan.x*.5, uSpan.y*.32, uSpan.z*.5); vec3 p = o + mod(s - o, uSpan); vP = p; vec4 c = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*c; float d = -c.z; vA = smoothstep(.8, 3.5, d)*smoothstep(uSpan.z*.5, uSpan.z*.32, d); vS = seed; gl_PointSize = clamp((uKind > 1.5 ? .34 : .055 + .07*seed.w)*uPx/max(d, .5), 1., 46.); }`
export const AIR_F = COMMON + /* glsl */`uniform float uKind; uniform sampler2D uLeaf; varying vec4 vS; varying float vA; varying vec3 vP;
void main(){ vec2 q = gl_PointCoord - .5; vec3 d = normalize(vP - uEye); float g = pow(max(0., dot(d, uSunD)), 5.), a; vec3 c;
  if (uKind > 1.5) { float r = uTime*(1. + vS.w) + vS.x*30.; q = mat2(cos(r), sin(r), -sin(r), cos(r))*q; q.y /= .35 + .65*abs(cos(r*1.7)); if (max(abs(q.x), abs(q.y)) > .5) discard; vec4 t = textureLod(uLeaf, q + .5, 3.); a = smoothstep(.3, .6, t.a)*vA; c = vec3(.35, .22, .03)*(probe(vP, vec3(0., 1., 0.)) + uSunC*lit(vP)*(.2 + g)); gl_FragColor = vec4(c, a); return; }
  a = smoothstep(.5, .1, length(q))*vA; c = uKind < .5 ? vec3(5., 1.7, .35)*(.3 + 1.3*pow(.5 + .5*sin(uTime*(2. + 5.*vS.w) + vS.x*60.), 3.)) : (uSunC*.10*lit(vP)*(.25 + 2.*g) + probe(vP, vec3(0., 1., 0.))*.05); gl_FragColor = vec4(c*a, 0.); }`
export const RAIN_V = /* glsl */`attribute vec4 seed; uniform vec3 uEye; uniform float uTime; varying float vA; varying vec3 vP; void main(){ vec3 S = vec3(34., 26., 34.), s = seed.xyz*S; s.y -= uTime*(17. + 5.*seed.w); vec3 o = uEye - S*vec3(.5, .4, .5), p = o + mod(s - o, S); p.y += position.y*(.55 + .4*seed.w); p.x += position.y*.03; vec3 r = normalize(cross(vec3(0., 1., 0.), p - uEye)); p += r*position.x*.010; vP = p; vA = .16 + .2*seed.w; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`
export const RAIN_F = COMMON + /* glsl */`varying float vA; varying vec3 vP; void main(){ vec3 d = normalize(vP - uEye); float g = pow(max(0., dot(d, uSunD)), 4.); gl_FragColor = vec4((probe(vP, -d)*.35 + uSunC*.06*g*lit(vP) + orb(vP, -d)*.5)*vA, 0.); }`
export const BIRD_V = /* glsl */`attribute vec4 seed; uniform float uTime, uCalm; uniform vec3 uHome; varying vec3 vP; vec3 path(float t, vec4 s){ float a = t*(.10 + .05*s.w) + s.x*6.283 + s.y*2., R = mix(34. + 110.*s.y*s.y, 20. + 26.*s.y, uCalm), h = 26.*sin(a*1.7 + s.z*6.) + 60.*(s.z - .4); return uHome + vec3(cos(a)*R*1.25, h, sin(a)*R*.8) + 7.*vec3(sin(t*.31 + s.x*9.), cos(t*.27 + s.y*9.), sin(t*.23 + s.z*9.)); }
void main(){ vec3 p = path(uTime, seed), f = normalize(path(uTime + .15, seed) - p), r = normalize(cross(f, vec3(0., 1., 0.))), u = cross(r, f); float k = 1.35 + .7*seed.w, w = sin(uTime*(6. + 4.*seed.w) + seed.x*50.)*.8*abs(position.x); vP = p + (r*position.x + f*position.z + u*w)*k; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const BIRD_F = COMMON + /* glsl */`varying vec3 vP; void main(){ gl_FragColor = air(vec3(.012), vP); }`
// The traffic of No. 228: each vehicle is only the line it leaves.
export const TRAIL_V = /* glsl */`attribute vec4 a0, a1; uniform vec3 uEye; varying vec3 vP; varying vec2 q; varying vec4 vI; void main(){ float t = position.x + .5; vec3 p = vec3(a0.x + .55*sin(t*34. + a1.w) + .3*sin(t*81. + a1.w*2.), a0.y + .16*sin(t*52. + a1.w*3.), a0.z - t*a0.w); vec3 d = p - uEye, u = normalize(cross(vec3(0., 0., 1.), d)); float w = a1.z*(1. + length(d)*.012); vP = p + u*position.y*w*2.; q = vec2(t*a0.w, position.y); vI = a1; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const TRAIL_F = COMMON + /* glsl */`varying vec3 vP; varying vec2 q; varying vec4 vI; void main(){ float x = fract(q.x/140. + uTime*vI.y/140. + vI.w), k = smoothstep(.0, .5, x)*smoothstep(1., .93, x); vec3 c = vI.x < .5 ? vec3(1., .93, .80) : vI.x < 1.5 ? vec3(1., .10, .03) : vI.x < 2.5 ? vec3(.40, .62, 1.) : vec3(1., .52, .12); float D = length(vP - uEye); gl_FragColor = vec4(c*k*1.7*smoothstep(.5, .1, abs(q.y))*exp(-D*uFog.x*1.3), 0.); }`
// The railing, drawn once as a mask and repeated down the bridge.
export const FENCE_F = COMMON + /* glsl */`uniform sampler2D uFence; varying vec3 vP; varying vec2 q; void main(){ float D = length(vP - uEye); float a = texture2D(uFence, q).a; if (a < .42) discard; gl_FragColor = air(vec3(.010) + orb(vP, vec3(-sign(vP.x), 0., 0.))*.06, vP); }`
export const BALL_F = COMMON + /* glsl */`uniform vec3 uBall; uniform float uOn; varying vec3 vP, vN; void main(){ vec3 V = normalize(uEye - vP); float f = max(dot(normalize(vN), V), 0.); vec2 q = vN.xy*.7 + vN.z*.2; float n = texture2D(uNoise, q*.4 + uTime*.003).r + .5*texture2D(uNoise, q*1.3 - uTime*.004).g; vec4 a = air(uBall*(.35 + .65*sqrt(f))*(.62 + .5*n), vP); gl_FragColor = vec4(mix(a.rgb, uBall*(.35 + .65*f), .55)*uOn, 0.); }`
