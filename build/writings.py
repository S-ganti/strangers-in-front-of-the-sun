"""Wears the writings: letters lose their sharp edge, chips fall out, and the tops fade as if rain had reached them. python build/writings.py"""
import numpy as np,os
from PIL import Image,ImageFilter
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); a=np.asarray(Image.open('build/writings.png').convert('L'),float)/255; H,W=a.shape; r=np.random.default_rng(4)
def noise(beta,seed): q=np.random.default_rng(seed); f=np.fft.rfft2(q.standard_normal((H//2,W//2))); k=np.hypot(np.fft.fftfreq(H//2,2/H)[:,None],np.fft.rfftfreq(W//2,2/W)[None]); k[0,0]=1; g=np.fft.irfft2(f*k**-beta*(k>6),s=(H//2,W//2)); g/=g.std(); return np.asarray(Image.fromarray(g.astype('f4')).resize((W,H),Image.BICUBIC))
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); y=(np.arange(H)%(H//2))/(H//2); y=y[:,None]; top=1-y      # 1 at the top of a panel
n=noise(1.25,1); m=noise(.7,2); age=np.where(y<.66,.55+1.5*np.clip((.36-y)/.36,0,1),-.55); wear=sm(.35,1.0,age+.62*n-1.15+.18*m); b=a*(1-wear*.92)
b=np.asarray(Image.fromarray((b*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.3)),float)/255; I=Image.fromarray((np.clip(b,0,1)*255).astype('u1')); f='docs/data/writings.webp'; I.save(f,quality=86,method=6); I.resize((1600,1280)).save('test/shots/_w.jpg',quality=88); print(I.size,os.path.getsize(f)//1000,'KB')
