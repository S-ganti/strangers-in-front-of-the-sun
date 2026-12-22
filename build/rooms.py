"""The world: one hall and ten rooms. Each room is built from something inside its photograph, and lit by that photograph.
python build/rooms.py [all|name ...] [rays=160]"""
import numpy as np,json,sys,os,subprocess,gzip,time,struct
from PIL import Image
from kit import *
import ceilings
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PH=json.load(open('build/photos.json')); ORDER=['mono','red','orange','yellow','green','cyan','blue','pink','white','black']
R0,DW,DH,TH=48.,1.5,20.,1.5      # hall radius, half a doorway, its height, thickness of the wall
def ratio(i): return PH[i]['w']/PH[i]['h']
def hero(id,h,D,x=0.,y=0.): w=h*ratio(id); return dict(id=id,c=[x,y+h/2,D-.06],r=[1,0,0],u=[0,1,0],w=w,h=h)
def stand(k,room,sides,mat=STEEL,t=.34,base=None,ropes=None,ground=None):
    """two more photographs, one on each side in front of you: sides = [(x, d, height of the picture, bottom edge, turn)]
    base: the slab goes down to here, otherwise it hangs; ropes: height of the ceiling it hangs from"""
    out=[]
    for i,(x,d,h,y,a) in enumerate(sides):
        id=f'{room}{i+1}'; w=h*ratio(id); a=-np.sign(x)*a; r=np.array([np.cos(a),0,np.sin(a)]); n=np.array([np.sin(a),0,-np.cos(a)]); y=y+(float(ground(np.array([x]),np.array([d]))[0]) if ground else 0); c=np.array([x,y+h/2,d]); lo=y+.01 if base is None else base; b=c-n*(t/2+.015)
        k.box(b[0]-w/2+.01,b[0]+w/2-.01,lo,y+h-.01,b[2]-t/2,b[2]+t/2,mat,1.,cell=.8,bev=.012,R=rot('y',-a),c=(b[0],(lo+y+h)/2,b[2]))
        if ropes:
            for q in (-.42,.42): p=b+r*q*w; k.tube((p[0],y+h-.02,p[2]),(p[0],ropes,p[2]),.022,STEEL,6,4)
        out.append(dict(id=id,c=c.tolist(),r=r.tolist(),u=[0,1,0],w=w,h=h))
    return out
def turned(k,c,P,mat,seg=12,tone=1.):          # something made on a lathe: P = [(height, radius)]
    P=np.asarray(P,float); a=np.linspace(0,2*np.pi,seg+1); V=np.stack([np.stack([c[0]+q*np.cos(a),np.full_like(a,c[1]+y),c[2]+q*np.sin(a)],-1) for y,q in P]); g=np.gradient(P,axis=0); N=np.stack([unit(np.stack([dy*np.cos(a),np.full_like(a,-dr),dy*np.sin(a)],-1)) for dy,dr in g]); k.add(V,N,k.quads(len(P)-1,seg),mat,tone)
def tree(k,p,v,L,r,n,mat):                      # each branch is a smaller tree
    v=unit(v); q=p
    for i in range(3): v2=unit(v+k.r.normal(0,.10,3)); e=q+v2*L/3; k.tube(q,e,r*(1-.1*i),mat,max(4,min(9,int(3+r*40))),3); q=e; v=v2
    if n==0: return
    for i in range(2 if k.r.random()<.72 else 3):
        a=unit(np.cross(v,k.r.normal(0,1,3))); t=k.r.uniform(.28,.68)*(1 if i else .6); w=v*np.cos(t)+np.cross(a,v)*np.sin(t); tree(k,q,w+[0,.10,0],L*k.r.uniform(.68,.86),r*(.72 if i==0 else .56),n-1,mat)
def wire(k,a,b,sag,r=.012,n=14,mat=STEEL):
    a,b=np.asarray(a,float),np.asarray(b,float); P=[a+(b-a)*t-np.array([0,4*sag*t*(1-t),0]) for t in np.linspace(0,1,n+1)]
    for p,q in zip(P[:-1],P[1:]): k.tube(p,q,r,mat,4,9)
def noise(x,y,seed=1):
    r=np.random.default_rng(seed); v=0
    for k in range(5): a=r.uniform(0,6.28,3); f=.05*1.9**k; v=v+np.sin(x*f*np.cos(a[0])+y*f*np.sin(a[0])+a[1]+1.7*np.sin(y*f*.7+a[2]))/1.6**k
    return v

def mono():
    k=Kit(); Z=np.load('build/well.npz'); up=-.18; cv=lambda p:np.stack([p[:,0],p[:,2]+up,p[:,1]+15],1); f3=lambda n:np.stack([n[:,0],n[:,2],n[:,1]],1)
    P=cv(Z['V']);N=f3(Z['N']);M=Z['M'];F=Z['F']; m=np.where(M==3,STEEL,CONCRETE);tone=np.where(M==1,.55,np.where(M==3,1,1.35)); k.P.append(P);k.N.append(N);k.F.append(F);k.M.append(m);k.T.append(tone);k.n+=len(P)
    cards=[]
    for key in Z.files:
        if not key.startswith('pts|'): continue
        _,c,nm=key.split('|'); a=Z[key]
        if c=='Iron': cards+=[[x,z+up,y+15,t,sx,sz] for x,y,z,t,sx,sy,sz in a]; continue
        src={'Column':'Column','Great bay':'Iron bay far','Twisted post':None}.get(nm); 
        if nm=='Twisted post':
            for x,y,z,t,sx,sy,sz in a: k.box(x-.034*sx,x+.034*sx,z+up,z+up+1.0*sz,y+15-.034*sx,y+15+.034*sx,STEEL,1.,cell=2,bev=.04)
            continue
        sv,sn,sf=(Z[f'src|{src}|{q}'] for q in 'VNF')
        for x,y,z,t,sx,sy,sz in a:
            c_,s_=np.cos(t),np.sin(t); q=sv*[sx,sy,sz]; q=np.c_[q[:,0]*c_-q[:,1]*s_+x,q[:,0]*s_+q[:,1]*c_+y,q[:,2]+z]; n=np.c_[sn[:,0]*c_-sn[:,1]*s_,sn[:,0]*s_+sn[:,1]*c_,sn[:,2]]; k.add(cv(q),f3(n),sf,CONCRETE if nm=='Column' else STEEL)
    ceilings.mono(k); PW=34.7;Ph=PW/ratio('mono0');X=3.2;D=115.;y0=-1+up;ht=y0+Ph
    k.grid((-40,0,D),(X-PW/2+40,0,0),(0,100,0),(0,0,-1),2,CONCRETE,.5);k.grid((X+PW/2,0,D),(40-X-PW/2,0,0),(0,100,0),(0,0,-1),2,CONCRETE,.5);k.grid((X-PW/2,ht,D),(PW,0,0),(0,100-ht,0),(0,0,-1),2,CONCRETE,.5)
    for sx in (-1,1): k.grid((sx*42,up,0),(0,0,D),(0,100,0),(-sx,0,0),4,CONCRETE,.4)
    k.door(-42,42,60,CONCRETE,.8,1.4); k.grid((-42,up,0),(84,0,0),(0,0,D+1),(0,1,0),.8,WATER)
    for i in range(16):                                    # the causeway
        for j in range(3): k.box(-2.2+j*1.47,-2.2+(j+1)*1.47-.02,-.3,0+k.r.uniform(-.004,.004),-1.5+i*2.4,-1.5+(i+1)*2.4-.02,PAVING,k.r.uniform(.85,1.1),cell=.5,bev=.02)
    h=hero('mono0',Ph,D,X,y0)
    return dict(lift=[60, 84, 0.8],k=k,photos=[h]+stand(k,'mono',[(-9.6,31,5.4,.35,.42),(9.6,27,5.4,.35,.42)],base=-.6),W=42,H=70,D=D,mirror=up,ripple=1.,cards=cards,inside=lambda x,d:(abs(x-0)<15.2)&(d<112),fog=.0035,gain=2.6,contrast=1.25,mono=1)
def red():
    k=Kit(11);W,H,D=18.,25.,58.; k.shell(W,H,D,CONCRETE,PAVING,.8,top=False); ceilings.red(k,W,H,D)
    for i,d in enumerate((9,15.5,22,29,36,43.5,50)):
        j=lambda s=.6:k.r.uniform(-s,s); xs=[-17.6,-11+j(1.5),-6.4+j(),-2.3,2.3,7+j(),12+j(1.5),17.6]; ys=[.75,7.2+(i%2)*.5,14.2+j(1.),21.+j(.5)]
        for x in xs: k.box(x-.17,x+.17,0,24.9,d-.28,d+.28,STEEL,1,cell=1.2,bev=.025)
        for q,y in enumerate(ys):
            for a,b in zip(xs[:-1],xs[1:]):
                if q==0 and a==-2.3: continue
                t=.32 if q==1 else .13; k.box(a+.17,b-.17,y-t,y+t,d-.24,d+.24,STEEL,1,cell=1.2,bev=.025)
        for a,b in zip(xs[:-1],xs[1:]):       # a few panes are boarded, a few carry shelves
            if a==-2.3: continue
            if k.r.random()<.2: k.box(a+.17,b-.17,ys[0],ys[1],d-.05,d+.05,STEEL,1,cell=1,bev=.01)
            elif k.r.random()<.3:
                for y in np.arange(2.2,6.6,1.25): k.box(a+.17,b-.17,y-.03,y+.03,d-.4,d+.3,STEEL,1,cell=1,bev=.01)
    for d,sides in ((22,(1,)),(29,(-1,)),(36,(1,)),(50,(-1,1))):       # what the shop sold: bottles and jars, against its light
        for s_ in sides:
            a,b=(2.5,6.3) if s_>0 else (-6.0,-2.5)
            for y in (.88,2.75):
                if y>1: k.box(a,b,y-.05,y,d-.28,d+.28,STEEL,1,cell=1,bev=.01)
                x=a+.3
                while x<b-.3:
                    q=k.r.uniform(.10,.25); H_=k.r.uniform(.7,1.45) if q<.18 else k.r.uniform(.45,.85); nk=q*(.32 if q<.18 else .8); turned(k,(x,y,d+k.r.uniform(-.08,.08)),[(0,0.001),(0,q*.96),(.03,q),(H_*.55,q),(H_*.70,(q+nk)/2),(H_*.78,nk),(H_*.95,nk),(H_*.96,nk*1.25),(H_,nk*1.25),(H_,.001)],STEEL,14); x+=q*2+k.r.uniform(.06,.5)
    return dict(lift=[24, 34, 1.6],k=k,photos=[hero('red0',24,D)]+stand(k,'red',[(-8.2,14.6,5.1,1.5,.20),(8.2,14.6,7.6,1.3,.20)],ropes=20.8),W=W,H=H,D=D,mirror=0.,ripple=.35,fog=.010,gain=4.6,contrast=1.25)
def orange():
    k=Kit(5);W,H,D=30.,64.,88.; path=lambda d:3.4*np.sin(d*.075)*np.clip(d/14,0,1)
    def h(x,d): a=np.abs(x-path(d)); g=np.clip((a-1.2)/9,0,1)**1.5; return .03+np.clip(d/6,0,1)*np.maximum(-.02,g*(2.0+.5*noise(x*2,d*2,3))+.05*noise(x*9,d*9,4)*np.clip(a/2,.15,1))+np.clip((d-66)/18,0,1)**1.4*2.2
    k.shell(W,H,D,CONCRETE,None,.45,2.2,top=False); ceilings.orange(k,W,H,D); k.surf(lambda a,b:np.stack([(a*2-1)*W,h((a*2-1)*W,b*D),b*D],-1),150,220,EARTH,1.,-1)
    r=k.r; n=70000; x=r.uniform(-W,W,n)*r.uniform(.08,1,n)**.9; d=r.uniform(1.5,D-1.5,n); a=np.abs(x-path(d)); ok=a>1.0+.25*noise(d*8,x*8,9); x,d,a=x[ok],d[ok],a[ok]; clump=np.clip(.75+.35*noise(x*7,d*7,12),.35,1.4)
    ht=(1.0+1.7*np.clip((a-.8)/5,0,1))*r.uniform(.65,1.25,len(x))*clump; blades=np.c_[x,h(x,d)-.05,-d,ht,r.uniform(0,6.283,len(x)),r.uniform(.05,.5,len(x))]
    gx,gd=-17.5,50.; tree(k,np.array([gx,float(h(np.array([gx]),np.array([gd]))[0])-.3,gd]),np.array([.10,1,0]),6.6,.50,8,STEEL)
    sides=[(-12.5,25,9.,.5,.42),(13.,29,6.6,.9,.42)]; far=lambda x,d:np.all([((x-a)**2+(d-b+1.2)**2)>(5 if q else 3.5)**2 for q,(a,b,*_) in enumerate(sides)],0); ok=far(blades[:,0],-blades[:,2]); blades=blades[ok|(k.r.random(len(blades))<.10)]
    return dict(lift=[60, 75, 1.2],k=k,photos=[hero('orange0',57,D,0,-1.5)]+stand(k,'orange',sides,ground=h,base=-.5),W=W,H=H,D=D,mirror=None,blades=blades,fog=.009,gain=2.4,contrast=1.15,top=[16,110],inside=lambda x,d:np.abs(x-path(d))<7)
def yellow():
    k=Kit(3);W,H,D=27.,40.,64.; k.shell(W,H,D,CONCRETE,PAVING,.7,top=False)
    ds=np.arange(7,58,7.2); ceilings.yellow(k,W,H,D,ds)
    for sx in (-1,1):
        for x in (12.6,19.4):
            for d in ds:
                k.box(sx*x-.42,sx*x+.42,0,24.0,d-.42,d+.42,CONCRETE,k.r.uniform(.8,1.15),cell=.9,bev=.05)
                for q in range(7): a=k.r.uniform(-.34,.34,2); t=k.r.uniform(-.28,.28,2); L=k.r.uniform(1.2,2.9); k.tube((sx*x+a[0],23.9,d+a[1]),(sx*x+a[0]+t[0],23.9+L,d+a[1]+t[1]),.028,STEEL,5,3)
        for f in range(1,6):
            y=4.7*f; k.box(sx*19.6-7.6,sx*19.6+7.6,y,y+.34,4,58,CONCRETE,.95,cell=1.1,bev=.04); e=sx*12.2; k.box(min(e,e+sx*.45),max(e,e+sx*.45),y-.42,y-.002,4,58,CONCRETE,1.05,cell=1.1,bev=.04)
            if f<5:
                for d0 in ds[:-1]:       # scaffold rails in some bays, block walls in others
                    q=k.r.random()
                    if q<.45: [k.tube((sx*12.1,y+.34+g,d0+.4),(sx*12.1,y+.34+g,d0+6.8),.035,STEEL,5,3) for g in (.55,1.1)]
                    elif q<.62: k.box(sx*15.9-.1,sx*15.9+.1,y+.34,y+4.2,d0+.4,d0+6.8,CONCRETE,.7,cell=1.2)
    A=np.array([25.,28.4,64.]);B=np.array([-13.,33.6,-.5]);U=np.array([0,1.,0]);w=unit(B-A);sd=unit(np.cross(w,U));L=np.linalg.norm(B-A);n=26;s=1.15   # the arm of the crane comes out of the picture and over your head
    top=lambda t:A+w*t*L+U*2.3;lo=lambda t,q:A+w*t*L+sd*q*s
    k.tube(top(0),top(1),.15,STEEL,8,3)
    for q in (-1,1): k.tube(lo(0,q),lo(1,q),.13,STEEL,8,3)
    for i in range(n):
        t0,t1,tm=i/n,(i+1)/n,(i+.5)/n; k.tube(lo(t0,-1),lo(t0,1),.06,STEEL,5,3); k.tube(lo(t0,-1),lo(t1,1),.05,STEEL,5,3)
        for q in (-1,1): k.tube(lo(t0,q),top(tm),.065,STEEL,5,3); k.tube(top(tm),lo(t1,q),.065,STEEL,5,3)
    c=A+w*.47*L; k.box(c[0]-1.5,c[0]+1.5,c[1]-.75,c[1]-.15,c[2]-1.2,c[2]+1.2,STEEL,1,cell=1,bev=.06)
    for a in (-.5,-.2,.2,.5): k.tube((c[0]+a,c[1]-.7,c[2]),(c[0]+a*.5,11.2,c[2]),.028,STEEL,5,4)
    k.box(c[0]-.42,c[0]+.42,10.1,11.3,c[2]-.2,c[2]+.2,STEEL,1,cell=.5,bev=.08); k.tube((c[0],10.2,c[2]),(c[0],9.3,c[2]),.07,STEEL,8,1)
    for i in range(9): a0,a1=np.pi*(.5+1.5*i/9),np.pi*(.5+1.5*(i+1)/9); k.tube((c[0]+.32*np.cos(a0),9.0+.32*np.sin(a0),c[2]),(c[0]+.32*np.cos(a1),9.0+.32*np.sin(a1),c[2]),.075,STEEL,8,1)
    return dict(lift=[30, 42, 0.7],k=k,photos=[hero('yellow0',32,D)]+stand(k,'yellow',[(-8.8,20,3.5,1.7,.42),(8.8,17,4.2,1.6,.42)],ropes=39.9),W=W,H=H,D=D,mirror=0.,ripple=.35,fog=.009,gain=2.2,contrast=1.2)
def green():
    k=Kit(4);W,H,D=26.,40.,66.; k.shell(W,H,D,CONCRETE,WATER,.35); cy=15.; ceilings.green(k)
    for i in range(10):
        d=5.5+i*5.9
        for j in range(26):
            a=2*np.pi*j/26+i*.085
            if np.sin(a)<-.80 or i<3 and np.sin(a)>.62: continue
            R=rot('d',a)@rot('y',.0); L=11.5+1.8*np.sin(a*3+i*.8); k.box(8.6,8.6+L,cy-.11,cy+.11,d-2.35,d+2.35,PLASTER,.8,cell=1.1,bev=.05,R=R,c=(0,cy,d))
    pads=[]
    for _ in range(900):                                    # leaves lying on the water
        x,d,q=k.r.uniform(-13,13),k.r.uniform(3,D-6),k.r.uniform(.28,1.15)
        if abs(x)<1.7+q or any((x-a)**2+(d-b)**2<(q+c+.12)**2 for a,b,c in pads) or np.sin(x*.5+d*.21)+np.sin(d*.33-x*.2)<.35: continue
        pads.append((x,d,q)); a0=k.r.uniform(0,6.28); a=np.linspace(a0+.16,a0+6.12,25); e=np.array([0.02,.55,.93,1.]); Y=np.array([.012,.018,.03,.075]); V=np.stack([np.stack([x+q*r_*np.cos(a),np.full_like(a,y),d+q*r_*np.sin(a)],-1) for r_,y in zip(e,Y)]); k.add(V,np.tile([0,1,0],(100,1)),k.quads(3,24),PLASTER,.55)
    return dict(lift=[27, 33, 15.],k=k,photos=[hero('green0',35,D,0,-1.)]+stand(k,'green',[(-6.5,14.35,3.5,.6,.34),(6.4,14.35,4.1,.3,.34)],base=-.3),W=W,H=H,D=D,mirror=0.,ripple=.5,fog=.008,gain=3.4,contrast=1.2)
def cyan():
    k=Kit(6);D=68.;n=7;L=D/n;W=28.;H=54.; a=lambda q:13.4+q*2.15;t=lambda q:39.6+q*2.1
    k.grid((-W,0,0),(2*W,0,0),(0,0,D),(0,1,0),.8,WATER)
    for q in range(n):
        d1=D-q*L;d0=d1-L;w,h=a(q),t(q); k.grid((-w,0,d0),(0,0,L),(0,h,0),(1,0,0),.9,PLASTER,.9);k.grid((w,0,d0),(0,0,L),(0,h,0),(-1,0,0),.9,PLASTER,.9)
        if q<n-1: W2,h2=a(q+1),t(q+1); k.grid((-W2,0,d0),(W2-w,0,0),(0,h,0),(0,0,-1),.7,PLASTER,.9);k.grid((w,0,d0),(W2-w,0,0),(0,h,0),(0,0,-1),.7,PLASTER,.9)
    peak=ceilings.cyan(k,n,D,L,a,t); k.door(-a(n-1),a(n-1),peak,PLASTER,.9); k.grid((-14,0,D),(28,0,0),(0,54,0),(0,0,-1),2,PLASTER,.5)
    x1,y,d=a(3)+.1,9.6,30.                                   # a diving board, and nobody on it
    k.box(7.,x1,y,y+.32,d-.55,d+.55,PLASTER,1.05,cell=.6,bev=.04); k.box(x1-3.4,x1,y-.7,y-.002,d-.9,d+.9,PLASTER,.95,cell=.6,bev=.05)
    for s_ in (-1,1):
        z_=d+s_*.62; k.tube((x1,y+1.15,z_),(11.4,y+1.15,z_),.05,STEEL,10,.8); k.tube((11.4,y+1.15,z_),(11.1,y+.9,z_),.035,STEEL,10,1); k.tube((11.1,y+.9,z_),(11.1,y+.1,z_),.035,STEEL,10,1); k.tube((14.,y+1.15,z_),(14.,y+.1,z_),.035,STEEL,10,1); k.tube((x1-2.6+s_*.34,-.6,d-.98),(x1-2.6+s_*.34,y+1.1,d-.98),.035,STEEL,10,1)
    for i in range(26): k.tube((x1-2.94,.12+i*.38,d-.98),(x1-2.26,.12+i*.38,d-.98),.026,STEEL,8,1)
    return dict(k=k,photos=[hero('cyan0',39.3,D)]+stand(k,'cyan',[(-12.2,22,9.,.35,.42),(12.2,19,9.,.35,.42)],PLASTER,base=-.3),W=W,H=H,D=D,mirror=0.,ripple=.8,fog=.007,gain=2.0,contrast=1.25,sat=1.6,inside=lambda x,d:np.abs(x)<a(np.floor((D-d)/L))-.5)
def blue():
    k=Kit(8);W,H,D=36.,20.,92.; k.shell(W,H,D,PLASTER,None,.75,1.6); [k.grid((s_*W,-.16,0),(0,0,D),(0,.17,0),(-s_,0,0),1.6,PLASTER,.75) for s_ in (-1,1)]; k.grid((-W,-.16,D),(2*W,0,0),(0,.17,0),(0,0,-1),1.6,PLASTER,.75); k.grid((-W,-.16,0),(2*W,0,0),(0,.17,0),(0,0,1),1.2,PLASTER,.75); k.grid((-W,-.14,0),(2*W,0,0),(0,0,D),(0,1,0),.9,WATER)
    x=0.
    for i in range(30):                                     # stones to step on, wandering
        d=1.2+i*2.35; x=5.2*np.sin(i*.33)*min(1,i/5); k.box(x-1.0,x+1.0,-.4,k.r.uniform(-.004,.004),d-.95,d+.95,PAVING,k.r.uniform(.9,1.2),cell=.4,bev=.03,R=rot('y',.33*np.cos(i*.33)*min(1,i/5)*.7+k.r.uniform(-.05,.05)))
    w=68.;h=w/ratio('blue0'); P=[(-23+1.1*i,16+i*14.5) for i in range(6)]      # poles in the water, and the wires that birds leave behind
    for x_,d_ in P: k.tube((x_,-.5,d_),(x_+.12,10.6,d_),.075,STEEL,9,1.5); k.tube((x_-.85,9.9,d_),(x_+1.05,9.9,d_),.045,STEEL,7,2); [k.tube((x_+q,9.9,d_),(x_+q,10.12,d_),.03,STEEL,6,1) for q in (-.8,1.)]
    for (a,b),(c_,e) in zip(P[:-1],P[1:]): [wire(k,(a+q,10.12,b),(c_+q,10.12,e),1.15) for q in (-.8,1.)]
    return dict(k=k,photos=[dict(id='blue0',c=[0,H-.06,48.],r=[1,0,0],u=[0,0,-1],w=w,h=h)]+stand(k,'blue',[(-14.,32,6.6,.35,.42),(14.6,37,7.,.35,.42)],base=-.6),W=W,H=H,D=D,mirror=-.14,ripple=.45,fog=.006,gain=1.7,contrast=1.2,sat=1.1)
def pink():
    k=Kit(9);D=74.;H=32.;W=36.; c=lambda d:9.5*np.sin(np.pi*np.clip(d/D,0,1))**1.0; w=lambda d:12.5+8.2*np.clip((d-22)/(D-22),0,1)**1.4
    k.grid((-W,0,0),(2*W+8,0,0),(0,0,D),(0,1,0),.8,WATER); L=lambda d:c(d)-w(d); R=lambda d:c(d)+w(d)
    for s_ in (-1,1):
        def f(a,b,s_=s_):
            d=a*D;e=1e-3;x0=c(d)+s_*w(d);dx=((c(d+e)+s_*w(d+e))-(c(d-e)+s_*w(d-e)))/(2*e);nx,nd=-s_/np.sqrt(1+dx*dx),s_*dx/np.sqrt(1+dx*dx); sl=d*1.12; y=b*H
            p=.62*np.sin(sl*2.05+.5*np.sin(y*.16+d*.2))+.28*np.sin(sl*4.6+1.3+.35*np.sin(y*.21))+.55*np.sin(sl*.42+s_); p=p*(1-.25*np.exp(-y/3)); return np.stack([x0+nx*p,y-.03,d+nd*p*np.clip(a*20,0,1)*np.clip((1-a)*20,0,1)],-1)
        k.surf(f,430,34,CLOTH,1.,1 if s_<0 else -1)
    ceilings.pink(k,-W,W+8,D,H,9.0,46.); k.grid((-W,0,D),(2*W,0,0),(0,H,0),(0,0,-1),2,CONCRETE,.4); k.door(-W,W,H,CONCRETE,.8)
    q=3.3; cx,cy,cd=20.2,q-.55,55.; k.surf(lambda a,b:np.stack([cx+q*np.sin(b*np.pi)*np.cos(a*2*np.pi),cy-q*np.cos(b*np.pi),cd+q*np.sin(b*np.pi)*np.sin(a*2*np.pi)],-1),64,40,PLASTER,2.2,-1)       # the moon came down
    return dict(k=k,photos=[hero('pink0',26.6,D)]+stand(k,'pink',[(-5.0,11.5,4.6,1.2,.55),(14.2,20,5.,1.3,.50)],ropes=31.9),W=W,H=H,D=D,mirror=0.,ripple=.25,fog=.007,gain=10.,contrast=1.3,sat=1.75,top=[15,75],inside=lambda x,d:(x>L(d)+1.8)&(x<R(d)-1.8))
def white():
    k=Kit(10);W,H,D=40.,46.,84.; k.shell(W,H,D,PLASTER,None,1.05,2.2,top=False); ceilings.white(k,W,H,D)
    def h(x,d): e=np.clip((d-1)/7,0,1)*np.clip((D-d)/6,0,1); q=d+3.2*np.sin(x*.075+.6)+1.1*np.sin(x*.19+d*.05); return .02+e*np.maximum(0,.24*(.5+.5*np.cos(q*1.24))**1.7+.5*np.sin(d*.09+x*.05)*np.clip((np.abs(x)-3)/20,0,1)+.04*np.sin(x*.31+q*.2))
    k.surf(lambda a,b:np.stack([(a*2-1)*W,h((a*2-1)*W,b*D),b*D],-1),150,420,PLASTER,1.1,-1)
    def hull(side):                                          # the boat from the photograph, left behind
        c0=np.array([-8.6,.42,14.5]); R=rot('y',.62)@rot('x',.0)@rot('d',.16)
        def f(a,b): t=a*2-1; b=np.clip(b,1e-4,1.); wide=1.02*np.clip(1-np.abs(t)**2.6,0,1)**.8+.02; low=-.62+.75*np.abs(t)**3.2; top=.52+.62*t*t; x=side*wide*np.sin(b*np.pi/2)**.8; y=low+(top-low)*(1-np.cos(b*np.pi/2))**.9; return np.stack([x,y,t*3.7],-1)@R.T+c0
        return f
    for s_ in (-1,1):
        f=hull(s_); k.surf(f,44,12,EARTH,.9,-s_); g=lambda a,b,f=f:f(a,b)*1.0+np.array([0,.035,0]); L_=[f(np.array(t),np.array(1.)) for t in np.linspace(0,1,23)]
        for p,q in zip(L_[:-1],L_[1:]): k.tube(p,q,.05,EARTH,7,2)
    for t in (.24,.42,.60,.78): a,b=hull(-1)(np.array(t),np.array(.86)),hull(1)(np.array(t),np.array(.86)); k.tube(a,b,.07,EARTH,6,1)
    return dict(k=k,photos=[hero('white0',36,D)]+stand(k,'white',[(-14.5,29,10.,.35,.40),(14.4,24,7.4,.5,.42)],PLASTER,base=-.4,ground=h),W=W,H=H,D=D,inside=lambda x,d:((x+8.6)*np.cos(.62)-(d-14.5)*np.sin(.62))**2/2.+((x+8.6)*np.sin(.62)+(d-14.5)*np.cos(.62))**2/18.>1,mirror=None,fog=.008,gain=2.7,contrast=1.1)
def black():
    k=Kit(14);W,H,D=32.,36.,74.; k.shell(W,H,D,CONCRETE,WATER,.16,top=False); ceilings.black(k,W,H,D); pts=[]
    for _ in range(6000):
        x,d=k.r.uniform(-W+3,W-3),k.r.uniform(7,D-7)
        if abs(x)<3.0+d*.17 or (d<25 and abs(x)<17) or any((x-a)**2+((d-b)*.8)**2<20 for a,b in pts): continue
        pts.append((x,d))
        w,t,h=k.r.uniform(.9,1.9),k.r.uniform(.22,.42),k.r.uniform(7,20); k.box(x-w,x+w,-.05,h,d-t,d+t,STEEL,1,cell=.9,bev=.05,R=rot('y',np.arctan2(x,D-d)*.8+k.r.uniform(-.5,.5)))
    for s_,y,v in ((-1,13.15,-.44),(1,13.82,.44)): k.tube((s_*13.9,y,D-.35),(s_*W,y+v,D-10.5),.105,PLASTER,12,3.6)       # the bright rail runs out of the photograph and on into the dark
    return dict(lift=[30, 40, 3.0],k=k,photos=[hero('black0',28,D,0,-.6)]+stand(k,'black',[(-9.6,20,5.2,.35,.42),(9.8,17.5,5.2,.35,.42)],base=-.3),W=W,H=H,D=D,mirror=0.,ripple=.3,fog=.004,top=[10,70],gain=13.,contrast=1.2,mono=1)
# The Ring: it stands in the water between the doors, and one part of it has fallen.
RC,RI,RO,RT=np.array([0,6.,24.]),21.2,26.,1.6      # centre (d = distance beyond the middle of the hall), inner and outer radius, half its thickness
GAP=(39.,59.)                                      # degrees: here a whole wheel has broken out
FALL=(rot('y',-.30)@rot('x',.55)@rot('d',np.deg2rad(41)-.25),np.array([16.6,.95,-2.]))   # how that wheel lies now, its face turned up to the light
def unfall():      # takes a point on the fallen wheel (as the walk sees it, z = -d) back to its place in the ring
    R,o=FALL; m=np.deg2rad(sum(GAP)/2); c=np.array([23.6*np.cos(m),23.6*np.sin(m),0]); Z=np.diag([1,1,-1.]); A=np.eye(4); A[:3,:3]=Z@R.T@Z; A[:3,3]=Z@(c-R.T@o); return A.T.ravel().tolist()
def ring(k,a0,a1,mat,turn=None,ends=(1,1)):
    def jag(e,r,z): r,z=np.asarray(r,float),np.asarray(z,float); return .7*(.016*np.sin(r*1.3+z*.9+e*9)+.011*np.sin(r*3.1-z*1.7+e*5)+.008*np.sin(z*3.3+r*1.1+e*3)+.005*np.sin(r*6.1+z*4.3+e))
    def pt(s,r,z,worn=True):
        s,r,z=np.broadcast_arrays(*(np.asarray(q,float) for q in (s,r,z))); A,B=np.deg2rad(a0)+(jag(1,r,z) if ends[0] else 0),np.deg2rad(a1)+(jag(2,r,z) if ends[1] else 0); a=A+(B-A)*s
        return np.stack([r*np.cos(a),r*np.sin(a),z],-1)
    def put(P,N,F,m,t=1.):
        P=np.asarray(P,float).reshape(-1,3);N=np.asarray(N,float).reshape(-1,3); N=np.broadcast_to(N,P.shape)
        if turn is None: k.add(P+RC,N,F,m,t)
        else: R,o=turn; mid=np.deg2rad((a0+a1)/2); c=np.array([23.6*np.cos(mid),23.6*np.sin(mid),0]); k.add((P-c)@R.T+o,N@R.T,F,m,t)
    L=np.deg2rad(a1-a0)*23.6; n=max(8,int(L/.30)); s=np.linspace(0,1,n+1)[:,None]; r=np.linspace(RI,RO,29)[None]; z=np.linspace(-RT,RT,9)[None]
    for sg in (-1,1): p=pt(s,r,sg*RT); put(p,(0,0,sg),k.quads(n,28),mat)
    for R_,sg in ((RI,-1),(RO,1)): p=pt(s,R_,z); q=p*[1,1,0]; put(p,unit(q)*sg,k.quads(n,8),mat)
    for e,sg in ((0,-1),(1,1)):                    # the broken ends are raw stone
        if not ends[e]: continue
        rr=np.linspace(RI,RO,29)[:,None];zz=np.linspace(-RT,RT,9)[None]; f=lambda r,z:pt(float(e),r,z); p=f(rr,zz); h=1e-3; nn=unit(np.cross(f(rr+h,zz)-f(rr-h,zz),f(rr,zz+h)-f(rr,zz-h))); a=np.deg2rad((a0,a1)[e]); t=np.array([-np.sin(a),np.cos(a),0])*sg; nn=nn*np.sign((nn*t).sum(-1,keepdims=True)); put(p,nn.reshape(-1,3),k.quads(28,8),CONCRETE,.9)
def hall():
    k=Kit(1);H=52.;th=lambda i:np.deg2rad(-90+20*i); out=lambda t,r:np.array([r*np.sin(t),0,r*np.cos(t)]); dh=np.arcsin(DW/R0)
    # author space: d = -z, so a door at angle t stands at (R sin t, 0, R cos t)
    def flute(a0,a1,n):
        def f(a,b):
            t=a0+(a1-a0)*a; s=a; r=R0-2.3*np.sin(np.pi*np.clip(s,0,1))**1.5; return np.stack([r*np.sin(t),b*H,r*np.cos(t)],-1)
        return f
    for i in range(9): k.surf(flute(th(i)+dh,th(i+1)-dh,1),56,58,CONCRETE,1.1,1)
    for i in range(10):
        t=th(i);f=np.array([np.sin(t),0,np.cos(t)]);r=np.array([np.cos(t),0,-np.sin(t)]);o=f*np.cos(dh)*R0
        for s_ in (-1,1): k.grid(o+r*s_*DW,f*TH,(0,DH,0),-r*s_,.5,CONCRETE,1.1)
        k.grid(o-r*DW+[0,DH,0],r*2*DW,f*TH,(0,-1,0),.5,CONCRETE,1.1); k.grid(o-r*DW+[0,DH,0],r*2*DW,(0,H-DH,0),-f,1.,CONCRETE,1.1)
    ceilings.hall(k,R0,H)
    # the two straight sides and the wall behind
    for s_ in (-1,1): k.grid((s_*R0,0,-56),(0,0,56-DW),(0,H,0),(-s_,0,0),1.6,CONCRETE,.9)
    k.grid((-R0,0,-56),(2*R0,0,0),(0,H,0),(0,0,1),2,CONCRETE,.9); k.grid((-R0-4,0,-56),(2*R0+8,0,0),(0,0,56+R0+4),(0,1,0),.8,WATER)
    ring(k,-20,GAP[0],CARVED,ends=(0,1)); ring(k,GAP[1],200,CARVED,ends=(1,0)); ring(k,*GAP,FALLEN,FALL)
    return dict(k=k,photos=[],W=R0+3,H=H,D=R0+3,back=56,mirror=0.,ripple=.55,fog=.010,gain=13.,contrast=1.25,sat=1.5,top=[6,46],fall=unfall())

def lamps(p,nx=None):
    """a photograph as a set of small lamps, each with the average colour of its own patch"""
    a=np.asarray(Image.open(f"docs/photo/{p['id']}-far.jpg").convert('RGB'),float)/255; a=np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); ny=max(4,round(nx*p['h']/p['w'])) if nx else 1
    H,W=a.shape[:2]; c=np.add.reduceat(np.add.reduceat(a,(np.arange(ny)*H//ny),0),(np.arange(nx)*W//nx),1)/((H/ny)*(W/nx)); u=(np.arange(nx)+.5)/nx-.5; v=.5-(np.arange(ny)+.5)/ny
    fl=np.array([1,1,-1.]);r,up,o=(np.array(p[q],float)*fl for q in 'ruc'); n=np.cross(r,up); P=o+u[None,:,None]*r*p['w']+v[:,None,None]*up*p['h']+n*.02; k=nx*ny
    return np.c_[P.reshape(-1,3),np.tile(n,(k,1)),c.reshape(-1,3),np.full(k,p['w']*p['h']/k)].astype('f4')
def bake(name,rays):
    t=time.time(); w=globals()[name](); P,N,F,M,T=w['k'].done(); back=w.get('back',0); G=(40,20,48)
    if name=='hall':
        L=[]
        for i,r in enumerate(ORDER):
            a=a_=np.deg2rad(-90+20*i); J=json.load(open(f'build/{r}.json')); h=J['photos'][0]; o=np.array([R0*np.sin(a),0,-R0*np.cos(a)])
            Q=np.array([[np.cos(a),0,-np.sin(a)],[0,1,0],[np.sin(a),0,np.cos(a)]])   # turns a room about the vertical to stand behind its door
            if r not in('blue','pink'): l=lamps(h,12); l[:,:3]=l[:,:3]@Q.T+o; l[:,3:6]=l[:,3:6]@Q.T; L.append(l)
            g=np.array(J['doorlight']); n=len(g)                                       # and the glow of the room itself, measured at its doorway
            y=(np.arange(n)+.5)*DH/n; q=np.c_[np.zeros(n),y,np.full(n,-TH-.3)]@Q.T+o; L.append(np.c_[q,np.tile(np.array([0,0,1.])@Q.T,(n,1)),g*2.2,np.full(n,2*DW*DH/n)].astype('f4')); s=[a for a in L[-2:] if abs(np.arctan2(a[:,0].mean(),-a[:,2].mean())-a_)<.15]; pw=sum((a[:,6:9].max(1)*a[:,9]).sum() for a in s)
            for a in s: a[:,6:9]*=(400./pw)**.6*(.35 if r=='black' else 1)        # doors differ less in strength than their photographs do
        g=np.array([np.array(json.load(open(f'build/{r}.json'))['doorlight']).mean(0) for r in ORDER]); g=g/g.max(1,keepdims=True)*np.array([.75,1,1,1,.8,.9,1,1,.8,.35])[:,None]*.075; ang=np.arange(40)*np.pi/20; pp=np.c_[45.*np.sin(ang),np.full(40,55.5),-45.*np.cos(ang)]
        i,col=ceilings.glass(P,M,g); pane=(i,col); j=ceilings.glass(pp,np.full(40,ceilings.PANE),g)[1]; L.append(np.c_[pp,unit(-pp*[1,0,1]),j*2.4,np.full(40,18.)].astype('f4'))
        L=np.concatenate(L)
    else: L=np.concatenate([lamps(p,16 if i==0 else 6) for i,p in enumerate(w['photos'])])
    box=np.array([-w['W'],w['mirror'] or 0,-w['D'],w['W'],min(w['H'],60),back],'f4'); cell=.25; wx,wz=int(2*w['W']/cell),int((w['D']+back)/cell); wb=np.array([-w['W'],-w['D'],w['W'],back,-1.,5.],'f4')
    al=np.array([ALB[m] for m in range(len(ALB))])[M]*np.clip(T,0,1.2); tmp=f'build/tmp_{name}'
    with open(tmp+'.in','wb') as f: f.write(struct.pack('8i',len(P),len(F),len(L),*G,wx,wz)); [f.write(np.asarray(a,'f4').tobytes()) for a in (box,wb,P,N,np.repeat(al[:,None],3,1))]; f.write(F.astype('i4').tobytes()); f.write(L.tobytes())
    msg=subprocess.run([os.path.abspath('build/light.exe'),tmp+'.in',tmp+'.out',str(rays)],capture_output=True,text=True); 
    if msg.returncode: raise SystemExit(name+' light failed '+msg.stderr)
    b=np.fromfile(tmp+'.out','f4'); n=len(P); C=b[:n*3].reshape(-1,3); see=b[n*3:n*4]; ng=G[0]*G[1]*G[2]; A=b[n*4:n*4+ng*3].reshape(-1,3); g=b[n*4+ng*3:].reshape(wz,wx); os.remove(tmp+'.in'); os.remove(tmp+'.out')
    if name=='hall': C[pane[0]]=pane[1]; yy=np.linspace(box[1],box[4],G[1]); A=(A.reshape(G[2],G[1],G[0],3)*(1-.88*np.clip((yy-26)/18,0,1))[None,:,None,None]).reshape(-1,3).astype('f4')      # no haze under the dome: its ribs stay clear
    x=np.linspace(-w['W'],w['W'],wx,endpoint=False)+cell/2; d=-(np.linspace(-w['D'],back,wz,endpoint=False)+cell/2); X,Dd=np.meshgrid(x,d)
    if 'inside' in w: g=np.where(w['inside'](X,Dd),g,-99)
    lo=np.minimum(P.min(0),box[:3]);hi=P.max(0);sc=(hi-lo).max()/65534; q=np.zeros((n,4),'i2'); q[:,:3]=np.round((P-lo)/sc)-32767; q[:,3]=np.clip(T*8000,0,32000); nn=np.zeros((n,4),'i1'); nn[:,:3]=np.round(N*127); nn[:,3]=M; li=np.c_[C,see].astype('f2')
    parts=dict(pos=q,nrm=nn,lit=li,idx=F.astype('u4'),air=np.c_[A,np.ones(ng)].astype('f2'),walk=np.clip(np.where(g<-50,-32000,g*1000),-32000,32000).astype('i2'))
    if 'blades' in w: parts['blades']=w['blades'].astype('f4')
    if 'cards' in w: c=np.array(w['cards'],'f4'); c[:,2]*=-1; parts['cards']=c
    head=dict(name=name,photos=w['photos'],lo=(lo+32767*sc).tolist(),sc=float(sc),box=box.tolist(),grid=G,walk=[wx,wz,cell,-w['W'],-w['D']],W=w['W'],H=w['H'],D=w['D'],arrays={}); [head.__setitem__(a,w.get(a)) for a in ('mirror','ripple','fog','gain','contrast','mono','sat','top','lift','fall')]
    at=0;blob=b''
    for a,v in parts.items():
        raw=v.tobytes(); raw+=b'\0'*(-len(raw)%4); head['arrays'][a]=[at,v.size,{'i2':'Int16','i1':'Int8','f2':'Uint16','u4':'Uint32','f4':'Float32'}[v.dtype.str[1:]]]; blob+=raw; at+=len(raw)
    A3=A.reshape(G[2],G[1],G[0],3); z=int(G[2]*(1-3./(w['D']+back))); head['doorlight']=A3[z,:max(1,int(G[1]*DH/w['H'])),G[0]//2-1:G[0]//2+1].mean(1).tolist() if name!='hall' else None
    j=json.dumps(head); json.dump(head,open(f'build/{name}.json','w')); j=j.encode(); j+=b' '*(-len(j)%4); z=gzip.compress(struct.pack('I',len(j))+j+blob,6); open(f'docs/data/{name}.bin','wb').write(z)
    print(f"{name:7} {msg.stdout.strip()} | light {np.percentile(C.max(1),[50,95]).round(3)} | {len(z)/1e6:.1f} MB | {time.time()-t:.0f} s",flush=True)
if __name__=='__main__':
    a=sys.argv[1:]; rays=next((int(x[5:]) for x in a if x.startswith('rays=')),160); names=[x for x in a if '=' not in x] or ['all']; names=ORDER+['hall'] if names==['all'] else names
    for n in names: bake(n,rays)
