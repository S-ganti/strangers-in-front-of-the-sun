// The look: every room is printed in five colours. Light decides which of the five a surface gets; only gold, lamps and photographs keep their own.
// Colours are display-linear from the start, so a photograph passes through to the screen untouched.
// Alpha says what a pixel is: 0 a photograph (leave it alone), .5 the world, above .5 how much it glows.
const BASE = /* glsl */`
precision highp float; uniform vec3 uEye, uSunP, uSunK, uSunC, uSunL, uTop, uMid, uHor, uGlowC, uRamp[5]; uniform vec4 uFog; uniform float uTime, uSunR, uClipY, uExp, uDusk; uniform sampler2D uNoise;
vec3 ramp(float t){ t = clamp(t, 0., 1.)*4.; vec3 c = mix(uRamp[0], uRamp[1], smoothstep(0., 1., t)); c = mix(c, uRamp[2], smoothstep(1., 2., t)); c = mix(c, uRamp[3], smoothstep(2., 3., t)); return mix(c, uRamp[4], smoothstep(3., 4., t)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 skyG(vec3 d){ float y = max(d.y, 0.); vec3 c = mix(uHor, uMid, smoothstep(0., .30, y)); c = mix(c, uTop, smoothstep(.16, .85, y)); float g = max(dot(d, normalize(uSunP - uEye)), 0.); return mix(c, uSunC, pow(g, 7.)*.16 + pow(g, 60.)*.30); }
vec3 air(vec3 c, vec3 p){ vec3 d = p - uEye; float L = length(d); d /= L; float a = 1. - exp(-L*uFog.x*exp(-max(p.y, 0.)*uFog.y)); d.y = abs(d.y)*.45; return mix(c, skyG(normalize(d)), a); }
`
export const COMMON = BASE + /* glsl */`vec4 put(vec3 c, float a){ return vec4(max(c, 0.) + (ign(gl_FragCoord.xy) - .5)*.0028, a); }
`
export const SOLID_V = /* glsl */`
attribute vec4 col, lit; varying vec3 vP, vN; varying vec4 vC; varying vec3 vL; varying vec3 vO;
void main(){ vec4 p = modelMatrix*vec4(position, 1.); vP = p.xyz; vO = position; vN = mat3(modelMatrix)*normal; vC = vec4(col.r, col.g*255./32., col.b, 1.); vL = lit.rgb*lit.rgb*lit.a*lit.a*6.; gl_Position = projectionMatrix*viewMatrix*p; }`
export const SHADOW = /* glsl */`
uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM; uniform vec3 uShadowK;
float shade(vec3 p, vec3 n){ if (uShadowK.z < .5) return 1.; vec4 q = uShadowM*vec4(p + n*uShadowK.y, 1.); vec3 s = q.xyz*.5 + .5; if (any(lessThan(s, vec3(0.))) || any(greaterThan(s, vec3(1.)))) return 1.; float a = ign(gl_FragCoord.xy)*6.283, o = 0.; s.z -= .0003; for (int i = 0; i < 6; i++) { float t = a + float(i)*2.4, r = sqrt((float(i) + .5)/6.)*uShadowK.x; o += texture(uShadow, vec3(s.xy + vec2(cos(t), sin(t))*r, s.z)); } return o/6.; }`
export const SOLID_F = COMMON + SHADOW + /* glsl */`
varying vec3 vP, vN, vO, vL; varying vec4 vC;
vec3 gold(float t){ vec3 a = vec3(.055, .016, .004), b = vec3(.42, .17, .035), c = vec3(.92, .56, .17), d = vec3(1., .90, .62); return t < .4 ? mix(a, b, t/.4) : t < .75 ? mix(b, c, (t - .4)/.35) : mix(c, d, min(1., (t - .75)/.25)); }
void main(){
  if (vP.y < uClipY) discard; vec3 n = normalize(vN), v = normalize(vP - uEye); if (dot(n, v) > 0.) n = -n; int k = int(vC.g + .5); float al = vC.r, dist = distance(vP, uEye);
  if (k == 2) { gl_FragColor = put(air(uGlowC*(.72 + .5*al), vP*vec3(1., 1., 1.)), .5 + .5*al*exp(-dist*uFog.x*.7)); return; }
  float sun = max(dot(n, uSunK), 0.); if (sun > 0.) sun *= shade(vP, normalize(vN)); vec3 L = vL + uSunL*sun; float l = dot(L, vec3(.30, .55, .15));
  if (k == 1) { vec3 r = reflect(v, n); float e = .50 + .42*r.y + .16*sin(r.x*5. + r.y*3.) + .10*sin(r.z*9. + r.x*4.); e = e*(.35 + .75*(1. - exp(-l*1.6))) + pow(max(dot(r, uSunK), 0.), 24.)*.9*step(.01, dot(uSunL, vec3(1.))) + pow(1. - abs(dot(n, v)), 4.)*.35; vec3 c = mix(gold(clamp(e, 0., 1.)), skyG(r), .16); gl_FragColor = put(air(c, vP), .5 + .32*smoothstep(.75, 1.1, e)*exp(-dist*.006)); return; }
  // Laid in courses: every block a slightly different pale, a fine joint between them, gone before it can shimmer.
  float d = 1.; if (vC.b > .5) { vec2 u = abs(n.y) > .7 ? vO.xz : abs(n.x) > abs(n.z) ? vO.zy : vO.xy; vec2 s = abs(n.y) > .7 ? vec2(3.2, 3.2) : vec2(3.4, 1.45); vec2 c = u/s; c.x += .5*mod(floor(c.y), 2.); vec2 id = floor(c), f = fract(c); float h = fract(sin(dot(id, vec2(127.1, 311.7)))*43758.5453), w = max(fwidth(c.x)*s.x, fwidth(c.y)*s.y), z = 1. - smoothstep(.12, .7, w); vec2 e = min(f, 1. - f)*s; float j = 1. - smoothstep(.018, .018 + max(w, .012)*1.2, min(e.x, e.y)); d = 1. + ((h - .5)*.16 - j*.34)*z; }
  if (k == 5) { float h = vO.y/1.15, w = fwidth(h), f = fract(h); d = 1. - .20*floor(mod(h, 2.))*(1. - smoothstep(.3, 1., w)) - .30*(1. - smoothstep(.03, .05 + w, min(f, 1. - f)))*(1. - smoothstep(.25, .8, w)); } vec3 no = texture2D(uNoise, (abs(n.y) > .7 ? vP.xz : vP.xy*vec2(1., .45) + vP.z*vec2(.7, .13))*.021).rgb; d *= .93 + .14*no.r; if (k == 4) { float b = texture2D(uNoise, vec2(atan(vN.z, vN.x)*.9, vO.y*.05 + vO.x*.03)).g; d *= .62 + .8*b; } if (k == 3) d *= .9 + .2*no.g;
  l *= al*d; float t = 1. - exp(-l*uExp); vec3 c = ramp(t); vec3 hue = L/max(l/(al*d), 1e-3); c *= mix(vec3(1.), clamp(hue, .4, 1.8), .22); if (k == 3) { float f = pow(1. - abs(dot(n, v)), 3.); c = c*.75 + skyG(reflect(v, n))*(.03 + .22*f)*min(1., l*6.); }
  gl_FragColor = put(air(c, vP), .5);
}`
export const DEPTH_V = 'void main(){ gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }'
export const SKY_V = 'varying vec4 q; void main(){ q = vec4(position.xy, 1., 1.); gl_Position = vec4(position.xy, 1., 1.); }'
export const SKY_F = COMMON + /* glsl */`varying vec4 q; uniform mat4 uInv; uniform float uCloud;
void main(){ vec4 h = uInv*q; vec3 d = normalize(h.xyz/h.w - uEye); if (uClipY > -1e8 && d.y < 0.) d.y = -d.y; vec3 s = uSunP - uEye; float D = length(s); s /= D; vec3 c = skyG(d); float g = acos(clamp(dot(d, s), -1., 1.)), r = uSunR/D, w = fwidth(g); float a = .5;
  // Clouds cut from paper: long flat shapes, each lit along its top.
  if (uCloud > 0. && d.y > .004) { float y = d.y; for (int i = 0; i < 4; i++) { float f = float(i), k = .045 + f*.075; vec2 u = vec2(atan(d.x, -d.z)*(1.5 - f*.17) + uTime*.0011*(f + 1.) + f*3.7, f*.31); float n = textureLod(uNoise, u*vec2(.55, 1.), 0.).r*.7 + textureLod(uNoise, u*vec2(1.9, 1.) + .3, 0.).g*.3; float top = k + (n - .52)*.21, m = smoothstep(top + .0016, top - .0016, y)*smoothstep(k - .052 - f*.012, k + .01, y)*step(.0, top - k + .05); float edge = smoothstep(top - .020, top, y); vec3 b = mix(mix(uHor, uMid, .30 + f*.17), uSunC, edge*(.22 + .55*exp(-g*2.2))); c = mix(c, b, m*uCloud*(.62 - f*.09)); } }
  float o = 1. - smoothstep(r - w, r + w, g); if (r > .0015) { c = mix(c, uSunC, o); c += uSunC*.22*exp(-max(g - r, 0.)/(r*.55 + .012))*(1. - o); a = .5 + .5*o; } gl_FragColor = put(c, a); }`
export const WATER_V = BASE + /* glsl */`varying vec3 vP; varying vec2 vS; uniform float uY, uSwell;
void main(){ vec3 p = position; p.y = uY; vec2 q = p.xz; vS = vec2(0.);
  #ifdef SEA
  float D = distance(p.xz, uEye.xz), k = uSwell*exp(-D*.006); for (int i = 0; i < 4; i++) { float f = float(i), L = 30./(1. + f*.9), a = .5 + f*1.3; vec2 d = vec2(sin(a)*.6, cos(a)); float w = 6.283/L, A = .42/(1. + f*.8), t = dot(q, d)*w + uTime*sqrt(9.8*w)*.55; p.xz += d*A*cos(t)*k; p.y += A*sin(t)*k; vS += d*w*A*cos(t)*k; }
  #endif
  vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`
export const WATER_F = COMMON + /* glsl */`varying vec3 vP; varying vec2 vS; uniform sampler2D uMirror, uFlow; uniform vec2 uRes; uniform vec4 uFlowBox; uniform vec3 uDeep; uniform float uRough;
void main(){ vec3 v = vP - uEye; float D = length(v); v /= D; vec4 fl = texture2D(uFlow, (vP.xz - uFlowBox.xy)/uFlowBox.zw); vec2 f = (fl.xy*4. - 2.)*.06;
  // Flow map: two copies of the ripples, each carried along the current and swapped before it stretches.
  float a = fract(uTime*.11), b = fract(uTime*.11 + .5), m = abs(a - .5)*2.; vec2 u = vP.xz*.045, x = vP.xz*.17; vec2 n = mix(texture2D(uNoise, u - f*a).rg + texture2D(uNoise, x - f*a*3.).ba, texture2D(uNoise, u - f*b + .37).rg + texture2D(uNoise, x - f*b*3. + .61).ba, m) - 1.; n += vS*.9;
  float far = exp(-D*.010); vec2 s = gl_FragCoord.xy/uRes + n*vec2(.05, .16)*uRough*(.25 + .75*far); vec3 r = texture2D(uMirror, clamp(s, .002, .998)).rgb; float F = .10 + .90*pow(1. - max(-v.y, 0.), 4.); vec3 deep = mix(uDeep, uRamp[1], .25 + .5*n.x*uRough); vec3 c = mix(deep, r, clamp(F, 0., .94));
  #ifdef SEA
  vec3 sd = normalize(uSunP - uEye); float tz = max(dot(normalize(vec3(v.x, 0., v.z)), normalize(vec3(sd.x, 0., sd.z))), 0.); vec2 g = texture2D(uNoise, vP.xz*vec2(.11, .30) + uTime*vec2(.01, .05)).rg; float gl = smoothstep(.66, .74, g.x*.6 + g.y*.4 + pow(tz, 40.)*.16)*pow(tz, 18.)*exp(-D*.0016); c = mix(c, uSunC, gl*.9);
  float cr = smoothstep(.30, .44, dot(vS, vec2(.4, 1.))*.8 + n.x*.22)*exp(-D*.014); c = mix(c, uRamp[3], cr*.35); float A = .5 + gl*.30;
  #else
  float A = .5;
  #endif
  #ifndef FLOOR
  float sh = smoothstep(.55, .95, fl.b + n.y*.30); c = mix(c, uRamp[3], sh*.22);
  #endif
  gl_FragColor = put(air(c, vP*vec3(1., 0., 1.)), A); }`
export const PEOPLE_V = /* glsl */`attribute vec4 at, cell; attribute float asp; varying vec2 q; varying vec3 vP; varying float vH; uniform vec3 uFace, uEye; uniform float uFlat;
void main(){ vec3 f = uFlat > .5 ? uFace : uEye - at.xyz; vec3 s = normalize(vec3(f.z, 0., -f.x)); vec3 p = at.xyz + s*position.x*at.w*asp + vec3(0., (position.y + .5)*at.w - .02, 0.); q = mix(cell.xy, cell.zw, uv); vH = uv.y; vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`
export const PEOPLE_F = COMMON + /* glsl */`uniform sampler2D uFigs; uniform float uLift; varying vec2 q; varying vec3 vP; varying float vH; void main(){ if (vP.y < uClipY) discard; float a = smoothstep(.30, .70, texture2D(uFigs, q).r); if (a < .3) discard; vec3 c = mix(uRamp[0], uRamp[1], .25*vH + uLift); gl_FragColor = vec4(air(c, vP), a); }`
export const PEOPLE_D = 'uniform sampler2D uFigs; varying vec2 q; void main(){ if (texture2D(uFigs, q).r < .5) discard; gl_FragColor = vec4(1.); }'
export const LEAF_V = BASE + /* glsl */`attribute vec4 at; attribute vec3 rot; varying vec2 q; varying vec3 vP; varying float vK;
void main(){ float c = cos(rot.x), s = sin(rot.x), e = cos(rot.y), f = sin(rot.y); vec2 p = position.xy*at.w; vec3 X = vec3(c, 0., s), Y = vec3(-s*f, e, c*f); float w = sin(uTime*.7 + at.x*.13 + at.z*.09)*.5 + sin(uTime*1.9 + at.y*.4)*.2; vP = at.xyz + X*p.x + Y*p.y + vec3(w*.16, 0., w*.1); q = uv; vK = rot.z; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const LEAF_F = COMMON + SHADOW + /* glsl */`uniform sampler2D uLeaf; varying vec2 q; varying vec3 vP; varying float vK; void main(){ if (vP.y < uClipY) discard; vec4 t = texture2D(uLeaf, q); float a = smoothstep(.32, .62, t.a); if (a < .2) discard; vec3 v = normalize(vP - uEye); float th = pow(max(dot(v, normalize(uSunP - uEye)), 0.), 3.), s = shade(vP, uSunK*.6); float l = (.22 + .5*s + .55*th)*vK*(.55 + .6*t.r)*(.7 + .3*smoothstep(0., 60., vP.y)); gl_FragColor = vec4(air(ramp(clamp(l, .12, .93)), vP), a); }`
export const LEAF_D = 'uniform sampler2D uLeaf; varying vec2 q; void main(){ if (texture2D(uLeaf, q).a < .45) discard; gl_FragColor = vec4(1.); }'
export const FENCE_F = COMMON + /* glsl */`uniform sampler2D uFence; varying vec2 q; varying vec3 vP; void main(){ if (vP.y < uClipY) discard; float a = texture2D(uFence, q).a; a = smoothstep(.25, .75, a); if (a < .04) discard; gl_FragColor = vec4(air(mix(uRamp[0], uRamp[1], .2), vP), a); }`

// A photograph as a stage. Every point is pushed away from or towards the place where you stand, along your line of sight,
// so from that place it is exactly the picture, and from anywhere else you can see that it is deep.
export const PHOTO_V = /* glsl */`uniform vec3 uAt, uR, uN, uFrom; uniform vec2 uWH; uniform float uDeepK, uFront; uniform sampler2D uDeepT; varying vec2 q; varying vec3 vP;
void main(){ q = uv; vec3 p = uAt + uR*(uv.x - .5)*uWH.x + vec3(0., (uv.y - .5)*uWH.y, 0.); vec2 e = min(uv, 1. - uv)*uWH/uWH.y; float w = smoothstep(0., .11, min(e.x, e.y)); vec3 t = texture2D(uDeepT, uv).rgb; float d = (uFront > .5 ? max(t.b, t.g + .012) : t.g)*2. - 1.; d = d < 0. ? d*uDeepK : d*uDeepK*.42; d *= w; float D = dot(uFrom - uAt, uN); p = uFrom + (p - uFrom)*(1. - d/D); vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); if (uFront > .5) gl_Position.z -= .00002*gl_Position.w; }`
export const PHOTO_F = COMMON + /* glsl */`uniform sampler2D uMap, uBack, uDeepT; uniform float uFront, uAtEye, uCover, uOpen, uShow, uClear; uniform vec4 uLamp, uRot; uniform vec3 uBands; varying vec2 q; varying vec3 vP;
void main(){ if (vP.y < uClipY || uShow < .01) discard; vec2 u = q; vec2 as = vec2(uBands.z, 1.), c = (u - uBands.xy)*as; float r = length(c), line = 0.;
  if (uOpen > 0. && r < uOpen*1.05) discard;
  float turn = abs(uRot.x) + abs(uRot.y) + abs(uRot.z) + abs(uRot.w); if (turn > .0005) { float b = r/.115; float a = b < 1. ? uRot.x : b < 2. ? uRot.y : b < 3. ? uRot.z : b < 4. ? uRot.w : 0.; float s = sin(a), k = cos(a); u = uBands.xy + mat2(k, s, -s, k)*c/as; float w = fwidth(b); if (b < 4.5) line = (1. - smoothstep(.02, .02 + w*1.5, abs(b - floor(b + .5))))*step(.5, b)*smoothstep(0., .3, turn); }
  vec2 gx = dFdx(q), gy = dFdy(q); vec4 t = texture2D(uDeepT, u); vec3 m = textureGrad(uMap, u, gx*.72, gy*.72).rgb; float a = 1.;
  if (uFront > .5) { a = t.r*(1. - smoothstep(.5, 1., uAtEye)); if (a < .01) discard; } else if (t.r > 0. && uAtEye < .5) m = mix(m, textureGrad(uBack, u, gx, gy).rgb, smoothstep(.0, .06, t.r)*(1. - smoothstep(0., .5, uAtEye)));
  if (uCover < 1. && q.y < .5) m *= smoothstep(.012, -.012, q.y - uCover*.52);
  if (uLamp.w < 1.) { vec2 d = (q - uLamp.xy)*as; float s = exp(-dot(d, d)/(uLamp.z*uLamp.z)); m *= mix(.035 + s*1.0, 1., uLamp.w); }
  m = mix(m, vec3(.92, .56, .17), line); float edge = min(min(q.x, 1. - q.x)*as.x, min(q.y, 1. - q.y)); if (uOpen > 0.) m = mix(vec3(.95, .62, .2), m, smoothstep(.0, .012, r - uOpen*1.05)); m *= uShow;
  gl_FragColor = vec4(uClipY > -1e8 ? mix(air(m, vP), m, uClear) : m, uFront > .5 ? a : 0.); }`
// Loose leaves over No. 534, dust, and halos round the lamps.
export const LOOSE_V = /* glsl */`attribute vec4 at, turn; varying vec2 q; varying float vK; varying vec3 vP; void main(){ vec3 a = turn.xyz; float c = cos(a.x), s = sin(a.x), e = cos(a.y), f = sin(a.y); vec2 p = position.xy*at.w; p = mat2(cos(a.z), sin(a.z), -sin(a.z), cos(a.z))*p; vP = at.xyz + vec3(c, 0., s)*p.x + vec3(-s*f, e, c*f)*p.y; q = uv; vK = turn.w; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`
export const LOOSE_F = COMMON + /* glsl */`uniform sampler2D uOne; varying vec2 q; varying float vK; varying vec3 vP; void main(){ vec4 t = texture2D(uOne, q); float a = smoothstep(.3, .6, t.a); if (a < .1) discard; vec3 c = vK < .33 ? vec3(.42, .13, .02) : vK < .66 ? vec3(.62, .36, .05) : vec3(.24, .25, .04); gl_FragColor = vec4(air(c*(.5 + .9*t.r), vP), a); }`
export const DUST_V = /* glsl */`attribute vec4 seed; uniform vec3 uEye; uniform float uTime, uPx, uDust; varying float vA; void main(){ vec3 b = vec3(60., 34., 60.); vec3 p = seed.xyz*b + vec3(sin(uTime*.13 + seed.w*40.)*2., uTime*(.10 + .25*seed.w)*uDust, cos(uTime*.1 + seed.w*70.)*2.); p = mod(p - uEye + b*.5, b) - b*.5 + uEye; vec4 v = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*v; float s = (.018 + .05*pow(seed.w, 6.))*uPx/-v.z; vA = smoothstep(.6, 3., -v.z)*smoothstep(30., 12., -v.z)*min(1., s*s)*(.5 + .5*sin(uTime*(.5 + seed.w) + seed.x*90.)); gl_PointSize = clamp(s, 1., 9.); }`
export const DUST_F = 'precision highp float; uniform vec3 uSunC; varying float vA; void main(){ vec2 d = gl_PointCoord - .5; float a = smoothstep(.5, .1, length(d))*vA; gl_FragColor = vec4(uSunC*a*.75, a*.3); }'
export const HALO_V = /* glsl */`attribute vec4 at; varying vec2 q; varying float vF; uniform vec4 uFog; uniform vec3 uEye; void main(){ q = position.xy*2.; float D = distance(at.xyz, uEye); vF = exp(-D*uFog.x*.8); vec4 v = viewMatrix*vec4(at.xyz, 1.); v.xy += position.xy*at.w*7.; v.z += 1.; gl_Position = projectionMatrix*v; }`
export const HALO_F = 'precision highp float; uniform vec3 uGlowC; uniform float uHalo; varying vec2 q; varying float vF; void main(){ float r = length(q); float a = pow(max(0., 1. - r), 2.6)*.55 + .22*exp(-r*r*60.); gl_FragColor = vec4(uGlowC*a*vF*uHalo, 0.); }'
export const BEAM_V = 'varying vec2 q; varying vec3 vP; void main(){ q = uv; vec4 p = modelMatrix*vec4(position, 1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }'
export const BEAM_F = COMMON + /* glsl */`varying vec2 q; varying vec3 vP; uniform float uK; uniform vec3 uTint; void main(){ float n = texture2D(uNoise, vec2(q.x*1.6 + uTime*.006, q.y*.35 + uTime*.01)).r; float a = smoothstep(0., .35, q.x)*smoothstep(1., .65, q.x)*smoothstep(0., .25, q.y)*smoothstep(1.02, .55, q.y)*(.35 + 1.1*n); a *= smoothstep(2., 16., distance(vP, uEye)); gl_FragColor = vec4(uTint*a*uK, 0.); }`
