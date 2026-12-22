"""python prep/layers.py <folder with originals> [id ...]
Opens each photograph up: who stands in front (alpha), what is behind them (repaired), and how far away everything is.
  docs/back/{id}.jpg   the photograph without the people in front of it
  docs/deep/{id}.png   R = alpha of the front layer, G = depth of the back layer, B = depth of the front layer (128 = the frame)"""
import sys, os, json, numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageDraw
from scipy import ndimage as nd
Image.MAX_IMAGE_PIXELS = None
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); FIG = json.load(open(R + '/src/figures.json'))
IDS = [120, 610, 664, 480, 198, 781, 534, 853, 848, 809, 705, 703, 875, 914]
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
def poly(w, h, pts, blur=0):
    im = Image.new('L', (w*2, h*2)); ImageDraw.Draw(im).polygon([(x*w/50, y*h/50) for x, y in pts], fill=255); a = np.asarray(im.resize((w, h), Image.BOX), float)/255
    return nd.gaussian_filter(a, blur) if blur else a
def fig(names, w, h):   # figures traced for the first edition
    a = np.zeros((h, w))
    for n in names:
        m = FIG[n]; x0, y0, x1, y1 = m['box']; X0, Y0, X1, Y1 = round(x0*w), round(y0*h), round(x1*w), round(y1*h)
        a[Y0:Y1, X0:X1] = np.maximum(a[Y0:Y1, X0:X1], np.asarray(Image.open(f'{R}/docs/fig/{n}.webp').convert('L').resize((X1-X0, Y1-Y0), Image.LANCZOS), float)[:h-Y0, :w-X0]/255)
    return a
def dark(L, lo, hi, least=0):
    a = 1-np.clip((L-lo)/(hi-lo), 0, 1)
    if least: lab, n = nd.label(a > .5); sz = nd.sum(a > .5, lab, range(1, n+1)); a = a*nd.binary_dilation(np.isin(lab, 1+np.flatnonzero(sz > least)), iterations=3)
    return a
def fill(im, a):   # push-pull: the missing part is rebuilt from ever smaller copies of what surrounds it, then given the same grain
    m = (nd.binary_dilation(a > .04, iterations=5)).astype(float); lv = []; c = im*(1-m)[..., None]; w = 1-m
    while min(w.shape) > 4: lv.append((c, w)); f = lambda q: nd.gaussian_filter(q, 1)[::2, ::2]; c = np.stack([f(c[..., k]) for k in range(3)], -1); w = f(w)
    o = c/np.maximum(w, 1e-4)[..., None]
    for c, w in reversed(lv):
        H, W = w.shape; up = np.stack([nd.zoom(o[..., k], (H/o.shape[0], W/o.shape[1]), order=1, grid_mode=True, mode='nearest') for k in range(3)], -1); t = np.clip(w, 0, 1)[..., None]; o = np.where(t > 1e-3, c/np.maximum(w, 1e-3)[..., None], 0)*t + up*(1-t)
    hi = im-nd.gaussian_filter(im, (2, 2, 0)); g = np.std(hi[m < .5]) if (m < .5).any() else 0; o = o+np.random.default_rng(1).normal(0, min(g, 6)*.6, o.shape[:2])[..., None]*m[..., None]; s = nd.gaussian_filter(m, 1.5)[..., None]; return np.clip(im*(1-s)+o*s, 0, 255)
def work(a):
    src, i = a; im = Image.open(f'{src}/{i}.jpg').convert('RGB'); k = min(1, 1800/max(im.size)); im = im.resize((round(im.width*k), round(im.height*k)), Image.LANCZOS); P = np.asarray(im, float); h, w = P.shape[:2]; L = P @ [.2126, .7152, .0722]/255
    y, x = np.mgrid[0:h, 0:w]; x = (x+.5)/w; y = (y+.5)/h; A = np.zeros((h, w)); far = np.zeros((h, w)); near = np.full((h, w), .5)   # far, near: -1 (away) .. +1 (out of the frame)
    ell = lambda cx, cy, rx, ry: np.hypot((x-cx)/rx, (y-cy)/ry)
    if i == 120: far = np.where(y < .455, -1, -1+1.5*sm(.455, 1, y)**.8)
    if i == 610: A = dark(L, .45, .85, 4000); A *= sm(.6, .63, y); far[:] = -1; near = .35+.35*fig([], w, h)
    if i == 664: e = ell(.385, .5, .315, .33); f = ell(.52, .5, .56, .55); far = np.where(e < 1, -1, -1+1.7*sm(0, 1, np.clip((e-1)/np.maximum(e-1+(1-np.minimum(f, .999))*2.2, 1e-3), 0, 1)))
    if i == 480: A = fig(['bather1', 'bather2'], w, h); wave = sm(.70, .80, y+.02*np.sin(x*20)); far = -1+.9*sm(.3, 1, y)+.8*wave; near = -.12+.0*x
    if i == 198: A = fig(['leap'], w, h); far = -1+1.3*sm(.90, 1, y); near = .75+.0*x
    if i == 781: A = dark(L, .16, .34, 900); A = np.maximum(A, poly(w, h, [(16.8, 58), (100, 58), (100, 100), (16.8, 100)])); A *= sm(.27, .30, y); far = -1+.5*sm(.2, .6, y); near = np.where((x > .47) & (y < .57), .95, .10+.25*sm(.5, .6, y))
    if i == 534: far = -1+1.15*sm(.62, .98, y); tr = poly(w, h, [(1, 0), (28, 0), (27, 40), (30, 70), (10, 72), (6, 60)], 26); sl = poly(w, h, [(8, 42), (28, 40), (36, 53), (72, 48), (98, 53), (92, 78), (74, 70), (42, 72), (44, 92), (36, 92), (22, 74), (10, 70)], 22); rt = poly(w, h, [(66, 34), (100, 8), (100, 60), (76, 56)], 30); far = np.maximum(far, np.maximum(-.25+0*x, 0*x-1+.75*tr)); far = far*(1-sl)+sl*.45; far = far*(1-rt)+rt*.2
    if i == 853: e = np.hypot((x-.555)*w/h, y-.515); far = -1+1.7*np.clip(1-.055/np.maximum(e, .055), 0, 1)**1.6
    if i == 848: e = np.hypot((x-.46)*w/h, y-.58); far = -1+1.5*np.clip(1-.08/np.maximum(e, .08), 0, 1)**1.4; far = np.maximum(far, -1+1.5*sm(.72, 1, y)); A = fig(['spinner'], w, h); near = .15+0*x
    if i == 809: A = dark(L, .06, .24); A *= sm(.36, .5, y); far = -1+.3*y; near = .35+.3*sm(.45, .6, x)*sm(.9, .7, x)
    if i == 705: A = poly(w, h, [(44, 47), (46, 41.5), (51, 38), (56, 39), (60, 43), (61.5, 50), (61, 56), (60, 62), (58.6, 66), (59, 71), (66, 73), (71, 75.5), (75, 84), (78, 101), (37, 101), (40, 80), (42, 76), (50, 73), (52.6, 70.5), (51.5, 65), (47.5, 61), (44.8, 55)], 9); e = np.hypot((x-.5)*w/h, y-.5); far = -1+1.3*sm(.2, .75, e); near = .45+0*x
    if i == 703: A = fig(['stranger'], w, h); A = np.maximum(A, dark(L, .05, .16, 3000)*sm(.9, .94, y)); far = -1+.9*sm(.75, 1, y)+.35*sm(.35, 0, y); near = .55+0*x
    if i == 875: A = dark(L, .3, .75, 2500); far[:] = -1; near = .15+.45*sm(.36, .40, x)*sm(.60, .56, x)
    if i == 914: A = fig(['pairL', 'pairR'], w, h); far = -1+1.35*sm(.60, 1, y); near = -1+1.35*sm(.60, 1, .82+0*y)+.02
    far = nd.gaussian_filter(far, w/160); near = nd.gaussian_filter(near, w/90)
    q = lambda v: (np.clip(v*.5+.5, 0, 1)*255+.5).astype('uint8'); os.makedirs(R+'/docs/back', exist_ok=True); os.makedirs(R+'/docs/deep', exist_ok=True)
    keep = sm(.665, .635, y) if i == 480 else 1; back = fill(P, A) if A.any() else P; back = back*keep[..., None]+P*(1-keep[..., None]) if i == 480 else back; Image.fromarray(back.astype('uint8')).save(f'{R}/docs/back/{i}.jpg', quality=88, optimize=True, progressive=True)
    Image.fromarray(np.stack([(np.clip(A, 0, 1)*255+.5).astype('uint8'), q(far), q(near)], -1)).save(f'{R}/docs/deep/{i}.png', optimize=True)
    t = Image.new('RGB', (900, 300)); 
    for n, g in enumerate([Image.fromarray(back.astype('uint8')), Image.fromarray((np.clip(A, 0, 1)*255).astype('uint8')).convert('RGB'), Image.fromarray(q(far)).convert('RGB')]): g.thumbnail((298, 298)); t.paste(g, (n*300, 0))
    return i, t
if __name__ == '__main__':
    ids = [int(v) for v in sys.argv[2:]] or IDS
    with ProcessPoolExecutor(7) as ex: out = list(ex.map(work, [(sys.argv[1], i) for i in ids]))
    S = Image.new('RGB', (1800, 300*((len(out)+1)//2)))
    for n, (i, t) in enumerate(out): ImageDraw.Draw(t).text((4, 4), str(i), fill=(255, 60, 0)); S.paste(t, (n % 2*900, n//2*300))
    S.save(R+'/test/shots/layers.jpg', quality=88)
