"""What stands over each room. Every one follows a way people have closed the space above their heads, chosen for the photograph below it,
and like everything else here it is lit by that photograph alone.
hall    a dome on a chain of forty windows, as in Hagia Sophia          mono    rose windows laid flat, as in the French cathedrals
red     stones reaching towards each other, as in the galleries of Angkor   orange  the hollow tower over the shrine at Thanjavur
yellow  columns that branch into stars, as in the Sagrada Familia       green   the hanging lotus of the temples of southern India
cyan    the pointed nave of a Gothic cathedral                          blue    none: the photograph is the ceiling
pink    the scalloped dome of the Little Hagia Sophia                   white   a boat turned over, as in the timber churches of Venice
black   the net of ribs in a late Gothic choir"""
import numpy as np
from kit import *
def sweep(k,P,r,mat,seg=6,tone=1.):            # a rib: a round bar along a line of points, thinner where r says so
    P=np.asarray(P,float); n=len(P); r=np.broadcast_to(np.asarray(r,float),(n,)); T=unit(np.gradient(P,axis=0)); u=np.array([0,1.,0]) if abs(T[0][1])<.9 else np.array([1.,0,0]); th=np.linspace(0,2*np.pi,seg+1); V=[];N=[]
    for i in range(n): u=unit(u-T[i]*(u@T[i])); w=np.cross(T[i],u); ring=np.cos(th)[:,None]*u+np.sin(th)[:,None]*w; V.append(P[i]+ring*r[i]); N.append(ring)
    k.add(np.array(V),np.array(N),k.quads(n-1,seg),mat,tone)
def field(k,f,x0,x1,d0,d1,cell,mat,tone=1.):   # a ceiling given as a height over every point of the floor
    nx,nd=int(np.ceil((x1-x0)/cell)),int(np.ceil((d1-d0)/cell)); x,d=np.meshgrid(np.linspace(x0,x1,nx+1),np.linspace(d0,d1,nd+1),indexing='ij'); e=.05; y=f(x,d); k.add(np.stack([x,y,d],-1),np.stack([(f(x+e,d)-f(x-e,d))/(2*e),-np.ones_like(x),(f(x,d+e)-f(x,d-e))/(2*e)],-1),k.quads(nx,nd),mat,tone)
def holed(k,x0,x1,d0,d1,cx,cd,R,y,mat,tone=1.,n=160,m=12):      # a flat ceiling with a round hole
    a=np.linspace(0,2*np.pi,n+1); c,s=np.cos(a),np.sin(a)
    with np_err(): t=np.minimum(np.where(c>0,(x1-cx)/c,(x0-cx)/c),np.where(s>0,(d1-cd)/s,(d0-cd)/s))
    b=np.linspace(0,1,m+1)[None]**1.4; r=R+(np.maximum(t,R)[:,None]-R)*b; k.add(np.stack([cx+r*c[:,None],np.full_like(r,y),cd+r*s[:,None]],-1),np.tile([0,-1,0],((n+1)*(m+1),1)),k.quads(n,m),mat,tone)
def np_err(): return np.errstate(divide='ignore',invalid='ignore')
def circle(cx,cd,r,y,n=96): a=np.linspace(0,2*np.pi,n+1); return np.stack([cx+r*np.cos(a),np.full_like(a,y),cd+r*np.sin(a)],-1)
def ends(k,W,H,D,h,mat,tone,cell=1.6): k.grid((-W,H,0),(2*W,0,0),(0,h,0),(0,0,1),cell,mat,tone); k.grid((-W,H,D),(2*W,0,0),(0,h,0),(0,0,-1),cell,mat,tone)

PANE=5         # in the hall this number means glass: it shows the colour of the room behind it
def hall(k,R0,H):
    R,y1,rise,n=44.,60.,20.,40; holed(k,-R0-4,R0+4,-56,R0+4,0,0,R,H,CONCRETE,.9,240,8); sweep(k,circle(0,0,R-.15,H,160),.5,CONCRETE,8,1.1); sweep(k,circle(0,0,R-.1,y1,160),.36,CONCRETE,8,1.1)
    at=lambda a,r,y:np.stack(np.broadcast_arrays(r*np.sin(a),y,r*np.cos(a)),-1); st=2*np.pi/n
    for i in range(n):
        c=i*st; hw=st*.27; Y0,Y1=H+1.1,H+4.9; m=9; q=np.linspace(0,np.pi,m); arch=np.r_[[[c-hw,Y0]],np.c_[c-hw*np.cos(q),Y1+hw*R*np.sin(q)],[[c+hw,Y0]]]     # the outline of one window: angle, height
        inn=lambda a:-np.stack([np.sin(a),0*a,np.cos(a)],-1)
        for a0,a1 in ((c-st/2,c-hw),(c+hw,c+st/2)): A,Y=np.meshgrid(np.linspace(a0,a1,3),np.linspace(H,y1,6),indexing='ij'); k.add(at(A,R,Y),inn(A),k.quads(2,5),CONCRETE,1.)
        A=np.array([c-hw,c+hw]); V=np.stack([at(A,R,np.full(2,H)),at(A,R,np.full(2,Y0))]); k.add(V,np.tile(inn(A),(2,1,1)),k.quads(1,1),CONCRETE,1.)
        top=arch[1:-1]; V=np.stack([at(top[:,0],R,top[:,1]),at(top[:,0],R,np.full(m,y1))]); k.add(V,np.tile(inn(top[:,0]),(2,1,1)),k.quads(1,m-1),CONCRETE,1.)
        full=np.r_[arch,arch[:1]]; V=np.stack([at(full[:,0],R,full[:,1]),at(full[:,0],R+1.6,full[:,1])]); mid=at(np.array(c),R,np.array(H+3.)); nn=unit(mid-V[0]); k.add(V,np.stack([nn,nn]),k.quads(1,len(full)-1),CONCRETE,1.2)
        V=np.stack([at(top[:,0],R+1.6,np.full(m,Y0)),at(top[:,0],R+1.6,top[:,1])]); k.add(V,np.tile(inn(top[:,0]),(2,1,1)),k.quads(1,m-1),PANE,1.)
    shell=lambda a,b:np.stack([R*np.cos(b)*np.sin(a),y1+rise*np.sin(b),R*np.cos(b)*np.cos(a)],-1); A,B=np.meshgrid(np.linspace(0,2*np.pi,121),np.linspace(0,np.pi/2,19),indexing='ij'); P=shell(A,B); N=-unit(np.stack([P[...,0]/R**2,(P[...,1]-y1)/rise**2,P[...,2]/R**2],-1)); k.add(P,N,k.quads(120,18),CONCRETE,.62)
    for i in range(n): b=np.linspace(.0,1.36,15); P=shell(np.full_like(b,(i+.5)*st),b); P[:,1]-=.12; sweep(k,P,.50-.28*b/1.36,CONCRETE,6,1.75)
    P=shell(np.linspace(0,2*np.pi,81),np.full(81,1.36)); P[:,1]-=.2; sweep(k,P,.40,CONCRETE,8,1.75)
def glass(P,M,colour):       # after the light is measured: which corners are glass, and what they show
    i=np.where(M==PANE)[0]; t=np.arctan2(P[i,0],-P[i,2]); t=np.round(t/(np.pi/20))*np.pi/20; t=np.where(np.abs(t)>np.pi/2,np.sign(t)*np.pi-t,t); return i,colour[np.clip(np.round((np.rad2deg(t)+90)/20-1e-3).astype(int),0,9)]*(.85-.62*np.clip((P[i,1:2]-53.1)/6,0,1))

def mono(k):
    for d in (16.,44.,72.):                    # three roses of stone, one behind the other, far up the shaft
        y,R=84.,11.; t=1.5
        for r,q in ((R,.42),(R*.62,.24),(R*.22,.26)): sweep(k,circle(0,d,r,y,72),q,PLASTER,6,t)
        for i in range(12):
            a=i*np.pi/6; c,s=np.cos(a),np.sin(a); k.tube((R*.22*c,y,d+R*.22*s),(R*c,y,d+R*s),.17,PLASTER,6,2.5,t); a+=np.pi/12; r=R*.81; sweep(k,circle(r*np.cos(a),d+r*np.sin(a),R*.175,y,20),.13,PLASTER,5,t); r=R*.45; sweep(k,circle(r*np.cos(a),d+r*np.sin(a),R*.105,y,14),.10,PLASTER,5,t)
def red(k,W,H,D):
    n,up,over=9,1.75,1.9; ends(k,W,H,D,n*up,CONCRETE,.8)
    for i in range(n):
        x=W-over*(i+1); y=H+up*i
        for s in (-1,1):
            d=-k.r.uniform(0,2)
            while d<D:
                L=k.r.uniform(2.2,3.6); a,b=max(0,d),min(D,d+L); j=k.r.uniform(-.05,.05,2); d+=L
                if b-a>.3: x0,x1=sorted((s*(x+j[0]),s*(x+over+.4))); k.box(x0,x1,y+j[1]*.6,y+up,a+.02,b-.02,CONCRETE,k.r.uniform(.8,1.2),cell=1.8,bev=.10,skip=('x+' if s>0 else 'x-')+'y+')
    k.grid((-1.2,H+n*up,0),(2.4,0,0),(0,0,D),(0,-1,0),2,CONCRETE,.5)
def orange(k,W,H,D):
    n=11; t=np.linspace(0,1,n+1)
    for i in range(n):
        a,b=W*(1-.92*t[i]),W*(1-.92*t[i+1]); p,q=D/2*(1-.92*t[i]),D/2*(1-.92*t[i+1]); y=H+3.0*i; c=D/2
        for s in (-1,1): k.grid((s*a,y,c-p),(0,0,2*p),(0,3.,0),(-s,0,0),2.2,CONCRETE,.8); k.grid((-a,y,c+s*p),(2*a,0,0),(0,3.,0),(0,0,-s),2.2,CONCRETE,.8); k.grid((s*b,y+3,c-p),(s*(a-b),0,0),(0,0,2*p),(0,-1,0),2.2,CONCRETE,1.); k.grid((-b,y+3,c+s*q),(2*b,0,0),(0,0,s*(p-q)),(0,-1,0),2.2,CONCRETE,1.); k.box(s*a-.5,s*a+.5,y-.45,y+.35,c-p,c+p,CONCRETE,1.1,cell=2.4,bev=.1); k.box(-a,a,y-.45,y+.35,c+s*p-.5,c+s*p+.5,CONCRETE,1.1,cell=2.4,bev=.1)
    k.grid((-W*.08,H+3*n,D/2*.92),(W*.16,0,0),(0,0,D*.08),(0,-1,0),2,CONCRETE,.4)
def yellow(k,W,H,D,ds):
    cx,cd=12.8,14.4; c0=ds[0]
    def star(x,d):                             # a field of funnels, each a star with sixteen folds around a small eye
        u=(np.mod(x+cx/4,cx/2)-cx/4); v=(np.mod(d-c0,cd/2)-cd/4); r=np.hypot(u,v); a=np.arctan2(v,u); f=np.abs(np.mod(a/(np.pi/8),1)-.5)*2; q=np.clip(1-r*(1+.30*f)/4.1,0,1); return H+4.6*q**1.9
    field(k,star,-W,W,0,D,.42,CONCRETE,.95)
    A=np.array([25.,28.4,64.]);B=np.array([-13.,33.6,-.5]); near=lambda p:np.linalg.norm(np.cross(p-A,unit(B-A)))
    for s in (-1,1):
        for j,d in enumerate(ds):              # the unfinished columns grow on, and divide
            b=np.array([s*12.6,23.9,d]); m=b+[-s*.5,5.6,0]; tips=[np.array([s*12.6+u,H+.2,d+v]) for u,v in ((-3.6,-2.6),(-3.6,2.6),(2.8,-2.6),(2.8,2.6))]
            if near(m)<4.2 or min(near(m+(t-m)*.4) for t in tips)<3.6: continue
            sweep(k,[b,b+(m-b)*.5,m],[.62,.50,.44],CONCRETE,10,1.05)
            for t in tips:
                e=m+(t-m)*.52+[0,.5,0]; sweep(k,[m,m+(e-m)*.5+[0,.25,0],e],[.34,.27,.24],CONCRETE,8,1.05)
                for z in (-1.1,1.1): sweep(k,[e,e+(t-e)*.5+[z*.45,.15,z*.3],t+[z,0,z*.7]],[.19,.15,.13],CONCRETE,6,1.05)
def green(k):
    cx,cd,Y=0.,10.5,39.2
    def row(n,r0,r1,y0,y1,w,turn,tone):
        for i in range(n):
            a=2*np.pi*i/n+turn; c,s=np.cos(a),np.sin(a)
            def f(u,v): t=(u*2-1); W=w*np.sin(np.pi*np.clip(v*.86+.10,0,1))**.62*(1-v**7); r=r0+(r1-r0)*v; z=t*W; y=y0+(y1-y0)*v-.55*np.sin(np.pi*v)+.34*(1-t*t)*w*.5-.9*np.clip(v-.72,0,1)**1.4; return np.stack([cx+r*c-z*s,y,cd+r*s+z*c],-1)
            k.surf(f,6,12,PLASTER,tone,-1)
    row(24,6.2,10.6,37.2,38.7,1.42,0,.75); row(16,3.6,7.6,35.7,37.4,1.45,np.pi/16,.85); row(12,1.5,4.6,34.2,35.9,1.15,0,.95); row(8,.2,2.2,32.9,34.4,.80,np.pi/8,1.)
    P=np.array([(Y,1.9),(35.5,1.6),(34.4,1.1),(33.2,.95),(32.3,.8),(31.6,.48),(31.1,.16),(30.9,.001)]); a=np.linspace(0,2*np.pi,25); V=np.stack([np.stack([cx+q*np.cos(a),np.full_like(a,y),cd+q*np.sin(a)],-1) for y,q in P]); k.add(V,np.tile(unit(np.stack([np.cos(a),0*a-.4,np.sin(a)],-1)),(len(P),1,1)),k.quads(len(P)-1,24),PLASTER,1.)
def pointed(w,h,rise,n=24):      # an outline from one springing to the other
    t=np.linspace(0,1,n+1); x=-w*(1-t); y=np.sqrt(np.maximum(0,1-((x-w)/(2*w))**2))/np.sqrt(.75)*rise; L=np.stack([x,h+y],-1); return np.r_[L,(L*[-1,1])[::-1][1:]]
def cyan(k,n,D,L,a,t,lean=.95):
    P=[pointed(a(q),t(q),a(q)*lean) for q in range(n)]; m=len(P[0]); s=np.linspace(0,1,m)
    for q in range(n):
        d1=D-q*L; d0=d1-L; p=P[q]; g=unit(np.gradient(p,axis=0)); N=np.stack([g[:,1],-g[:,0],0*s],-1); r=5; V=np.stack([np.c_[p,np.full(m,d)] for d in np.linspace(d0,d1,r+1)]); k.add(V,np.tile(N,(r+1,1,1)),k.quads(r,m-1),PLASTER,.9); on=lambda u,d:np.c_[np.interp(u,s,p[:,0]),np.interp(u,s,p[:,1])-.05,np.broadcast_to(d,u.shape)]
        sweep(k,on(s,np.full(m,d0+.02)),.24,PLASTER,8,1.); sweep(k,on(s,d0+L*s),.15,PLASTER,6,1.); sweep(k,on(s,d1-L*s),.15,PLASTER,6,1.); k.tube((0,p[m//2,1]-.05,d0),(0,p[m//2,1]-.05,d1),.15,PLASTER,6,2)
        if q<n-1:
            h,w2,h2=t(q),a(q+1),t(q+1); out=np.r_[[[-w2,h]],P[q+1],[[w2,h]]]; inn=np.r_[[[-a(q),h]],p,[[a(q),h]]]; V=np.stack([np.c_[inn+(out-inn)*b,np.full(len(out),d0)] for b in np.linspace(0,1,5)]); k.add(V,np.tile([0,0,-1],(V.size//3,1)),k.quads(4,len(out)-1),PLASTER,.9)
    return t(n-1)+a(n-1)*lean
def pink(k,x0,x1,D,H,cx,cd):
    R,rise,n=16.5,13.,16; holed(k,x0,x1,0,D,cx,cd,R,H,CONCRETE,.5,192,10)
    def f(a,b): t=a*2*np.pi; q=b*np.pi/2; lobe=np.abs(np.sin(t*n/2))**.9; r=R*np.cos(q); y=H+rise*np.sin(q); return np.stack([cx+r*np.cos(t)*(1+.075*lobe*np.sin(np.pi*b)),y+1.5*lobe*np.sin(np.pi*np.clip(b*1.05,0,1)),cd+r*np.sin(t)*(1+.075*lobe*np.sin(np.pi*b))],-1)
    a,b=np.meshgrid(np.linspace(0,1,n*8+1),np.linspace(0,.995,15),indexing='ij'); e=1e-3; N=unit(np.cross(f(a+e,b)-f(a-e,b),f(a,b+e)-f(a,b-e))); P=f(a,b); N*=np.sign((N*(np.array([cx,H,cd])-P)).sum(-1,keepdims=True)); k.add(P,N,k.quads(n*8,14),CLOTH,1.)
    sweep(k,circle(cx,cd,R,H,128),.30,CLOTH,8,1.)
def white(k,W,H,D):
    rise=17.; w=lambda d:np.maximum(W*np.clip(1-np.abs(2*d/D-1)**3.2,0,1)**.62,.02); f=lambda x,d:H+rise*np.clip(1-np.abs(2*d/D-1)**4,0,1)**.7*np.clip(1-(np.abs(x)/w(d))**2.1,0,1)
    field(k,f,-W,W,0,D,1.1,PLASTER,1.05)
    for d in np.arange(5.2,D-4,4.6): s=np.linspace(-1,1,41); s=np.sign(s)*np.abs(s)**.8; x=s*w(d)*.995; sweep(k,np.stack([x,f(x,np.full_like(x,d))-.10,np.full_like(x,d)],-1),.24,PLASTER,6,.92)
    d=np.linspace(1.5,D-1.5,60); sweep(k,np.stack([0*d,f(0*d,d)-.15,d],-1),.42,PLASTER,8,.92)
    for q in (.22,.43,.62,.79,.92):
        for s in (-1,1): x=s*q*w(d); sweep(k,np.stack([x,f(x,d)-.05,d],-1),.085,PLASTER,5,.9)
def black(k,W,H,D):
    rise=10.; f=lambda x,d:H+rise*np.sqrt(np.maximum(0,1-(np.abs(x)/W)**1.7)); ends(k,W,H,D,rise+.4,CONCRETE,.16,3); field(k,f,-W,W,0,D,2.4,CONCRETE,.16)
    p=D/4; S=np.linspace(-1,1,33)
    def rib(x,d,r):
        ok=(d>=0)&(d<=D); x,d=x[ok],d[ok]
        if len(x)>3: sweep(k,np.stack([x,f(x,d)-.12,d],-1),r,PLASTER,7,.9)
    for i in range(-3,5):                      # ribs cross and cross again until they make a net
        for g in (-1,1): rib(S*W,p*(i+.5)+g*S*p*1.5,.085)
    for i in range(5): rib(S*W,np.full(33,min(D-.1,max(.1,p*i))),.11)
    d=np.linspace(0,D,40); rib(0*d,d,.11)
