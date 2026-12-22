"""The strangers on the ring: outlines taken from the photographs: two people on a bridge, one in the air, a boat, a crane and its workers, reeds, two flocks, turned into soft relief. python build/figures.py -> build/figures.npz"""
import numpy as np,os
from PIL import Image,ImageFilter
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def biggest(m,seed):          # the part of the outline that hangs together with one chosen point
    a=np.zeros_like(m); a[seed]=m[seed]
    while True:
        b=a.copy(); b[1:]|=a[:-1]; b[:-1]|=a[1:]; b[:,1:]|=a[:,:-1]; b[:,:-1]|=a[:,1:]; b&=m
        for ax in (0,1):      # sweep, so that long shapes fill quickly
            for d in (1,-1):
                q=b if d>0 else np.flip(b,ax); w=m if d>0 else np.flip(m,ax); q=np.moveaxis(q.copy(),ax,0); w=np.moveaxis(w,ax,0)
                for i in range(1,len(q)): q[i]|=q[i-1]&w[i]
                q=np.moveaxis(q,0,ax); b=q if d>0 else np.flip(q,ax)
        if (b==a).all(): return a
        a=b
def swell(m,px):              # from outline to relief: steep at the edge, round towards the middle
    I=Image.fromarray((m*255).astype('u1')); h=0.
    for k,w in ((.35,.30),(1,.30),(2.4,.25),(5,.15)): b=np.asarray(I.filter(ImageFilter.GaussianBlur(px*k)),float)/255; h=h+w*np.clip(b*2-1,0,1)
    return h
def fill(m):               # pinholes from grain and buttons are closed, real gaps stay open
    from scipy import ndimage as nd; l,n=nd.label(~m); c=np.bincount(l.ravel()); return m|(c<420)[l]
def load(i,box,W): a=Image.open(f'docs/photo/{i}.jpg').convert('L'); w,h=a.size; a=a.crop([int(box[0]*w),int(box[1]*h),int(box[2]*w),int(box[3]*h)]); return np.asarray(a.resize((W,round(W*a.size[1]/a.size[0])),Image.LANCZOS),float)/255
a=load('mono0',(0,.62,1,1),900); two=fill(a<.80)
b=load('mono2',(.5,.03,.80,.895),420); d=b<.34; ys,xs=np.nonzero(d[180:260,120:300]); one=fill(biggest(d,(ys[len(ys)//2]+180,xs[len(xs)//2]+120)))
def rgb(i,box,W): a=Image.open(f'docs/photo/{i}.jpg').convert('RGB'); w,h=a.size; a=a.crop([int(box[0]*w),int(box[1]*h),int(box[2]*w),int(box[3]*h)]); return np.asarray(a.resize((W,round(W*a.size[1]/a.size[0])),Image.LANCZOS),float)/255
def drop(m,n): from scipy import ndimage as nd; l,_=nd.label(m); c=np.bincount(l.ravel()); c[0]=0; return (c>=n)[l]      # specks go
boat=drop(rgb('white0',(.28,.50,.72,.63),900).mean(-1)<.43,900); crane=drop(rgb('yellow0',(0,.01,1,.20),1500)[...,0]<.34,60); men=drop(rgb('yellow0',(.0,.53,1,.72),1500)[...,0]<.34,40)
reeds=drop(rgb('orange0',(0,.57,1,.82),1100)[...,0]<.36,40); flock=drop(rgb('green2',(.05,.02,.97,.62),1500).max(-1)<.29,14); birds=drop(rgb('blue0',(0,0,1,.62),1500)[...,2]<.25,14)
def larger(m,n,k):          # the n biggest birds, each k times its size, in its own place in the sky
    from scipy import ndimage as nd; l,q=nd.label(m); c=np.bincount(l.ravel()); c[0]=0; o=np.zeros_like(m); used=[]
    for b in np.argsort(-c):
        s=nd.find_objects((l==b).astype(int))[0]; y,x=(s[0].start+s[0].stop)/2,(s[1].start+s[1].stop)/2; g=Image.fromarray(((l==b)[s]*255).astype('u1')); f=min(k,130/max(g.size)); g=np.asarray(g.resize((max(1,int(g.width*f)),max(1,int(g.height*f))),Image.BICUBIC))>127; h,w=g.shape; a,e=int(y-h/2),int(x-w/2)
        if a<4 or e<4 or a+h>m.shape[0]-4 or e+w>m.shape[1]-4 or any(np.hypot(y-v,x-u)<115 for v,u in used): continue
        o[a:a+h,e:e+w]|=g; used.append((y,x))
        if len(used)==n: break
    return o
flock,birds=larger(flock,15,4.2),larger(birds,17,3.4)
fade=np.clip(np.minimum(np.arange(reeds.shape[1]),np.arange(reeds.shape[1])[::-1])/150,0,1)**.7      # the reeds thin out to both sides
np.savez_compressed('build/figures.npz',two=swell(two,7).astype('f4'),one=swell(one,6).astype('f4'),boat=swell(boat,5).astype('f4'),crane=swell(crane,2).astype('f4'),men=swell(men,2.2).astype('f4'),reeds=(swell(reeds,2)*fade).astype('f4'),flock=swell(flock,2.2).astype('f4'),birds=swell(birds,2.2).astype('f4'))
sheet=np.zeros((3000,1500)); y0=0
for m in (boat,crane,men,reeds,flock,birds): h,w=m.shape; sheet[y0:y0+h,:w]=m[:h]; y0+=h+8
os.makedirs('test/shots',exist_ok=True); Image.fromarray((sheet*255).astype('u1')).resize((750,1500)).save('test/shots/_fig2.jpg')
s=np.zeros((max(two.shape[0],one.shape[0]),1340)); s[:two.shape[0],:900]=swell(two,7); s[:one.shape[0],910:910+one.shape[1]]=swell(one,6); os.makedirs('test/shots',exist_ok=True); Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save('test/shots/_fig.jpg'); print(two.shape,one.shape)
