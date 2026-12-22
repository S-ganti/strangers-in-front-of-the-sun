"""The carved strips as pictures for the walk: slope across, slope up, how much sky each point sees, and (alpha) where the light inside the stone comes out. python build/ringmaps.py"""
import numpy as np,os
from PIL import Image
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
for w,W in (('face',8192),('rim',2048)):
    p=[np.load(f'build/ring_{w}{k}.npz') for k in (range(5) if w=='face' else ('',))]; d={k:np.concatenate([q[k] for q in p],1) for k in ('n','ao','g')}; n=d['n'].astype('f4'); a=np.dstack([n[:,:,0]*.5+.5,n[:,:,1]*.5+.5,np.clip(d['ao'].astype('f4'),0,1)**1.15]); I=Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1')[::-1]); K=Image.fromarray((np.clip(d['g'].astype('f4'),0,1)*254+1.5).astype('u1')[::-1]); I=I.resize((W,round(W*I.size[1]/I.size[0]/4)*4),Image.LANCZOS); I.putalpha(K.resize(I.size,Image.LANCZOS)); f=f'docs/data/ring-{w}.webp'; I.save(f,quality=88,method=6,exact=True); print(f,I.size,os.path.getsize(f)//1000,'KB')
