"""The world: one hall and ten rooms. Each room is built from something inside its photograph, and lit by that photograph.
python build/rooms.py [all|name ...] [rays=160]"""
import numpy as np,json,sys,os,subprocess,gzip,time,struct
from PIL import Image
from kit import *
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PH=json.load(open('build/photos.json')); ORDER=['mono','red','orange','yellow','green','cyan','blue','pink','white','black']
R0,DW,DH,TH=48.,1.5,20.,1.5      # hall radius, half a doorway, its height, thickness of the wall
def ratio(i): return PH[i]['w']/PH[i]['h']
def hero(id,h,D,x=0.,y=0.): w=h*ratio(id); return dict(id=id,c=[x,y+h/2,D-.06],r=[1,0,0],u=[0,1,0],w=w,h=h)
def pair(room,h1,h2,W,y=1.6,gap=2.2,d=.06):
    """two more photographs on the wall behind you: found when you turn round"""
    out=[]
    for k,(h,s) in enumerate(((h1,-1),(h2,1))):
        i=f'{room}{k+1}'; w=h*ratio(i); room_=W-DW-gap-.8
        if w>room_: h*=room_/w; w=room_
        out.append(dict(id=i,c=[s*(DW+gap+w/2),y+h/2,d],r=[-1,0,0],u=[0,1,0],w=w,h=h))
    return out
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
    PW=34.7;Ph=PW/ratio('mono0');X=3.2;D=115.;y0=-1+up;ht=y0+Ph
    k.grid((-40,0,D),(X-PW/2+40,0,0),(0,100,0),(0,0,-1),2,CONCRETE,.5);k.grid((X+PW/2,0,D),(40-X-PW/2,0,0),(0,100,0),(0,0,-1),2,CONCRETE,.5);k.grid((X-PW/2,ht,D),(PW,0,0),(0,100-ht,0),(0,0,-1),2,CONCRETE,.5)
    for sx in (-1,1): k.grid((sx*42,up,0),(0,0,D),(0,100,0),(-sx,0,0),4,CONCRETE,.4)
    k.door(-42,42,60,CONCRETE,.8,1.4); k.grid((-42,up,0),(84,0,0),(0,0,D+1),(0,1,0),.8,WATER)
    for i in range(16):                                    # the causeway
        for j in range(3): k.box(-2.2+j*1.47,-2.2+(j+1)*1.47-.02,-.3,0+k.r.uniform(-.004,.004),-1.5+i*2.4,-1.5+(i+1)*2.4-.02,PAVING,k.r.uniform(.85,1.1),cell=.5,bev=.02)
    h=hero('mono0',Ph,D,X,y0)
    return dict(k=k,photos=[h]+pair('mono',5.8,5.8,18,2.4),W=42,H=70,D=D,mirror=up,ripple=1.,cards=cards,inside=lambda x,d:(abs(x-0)<15.2)&(d<112),fog=.0035,gain=2.6,contrast=1.25,mono=1)
def red():
    k=Kit(11);W,H,D=18.,25.,58.; k.shell(W,H,D,CONCRETE,PAVING,.8)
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
    return dict(k=k,photos=[hero('red0',24,D)]+pair('red',7.5,10,W),W=W,H=H,D=D,mirror=0.,ripple=.35,fog=.010,gain=4.6,contrast=1.25)
def orange():
    k=Kit(5);W,H,D=30.,64.,88.; path=lambda d:3.4*np.sin(d*.075)*np.clip(d/14,0,1)
    def h(x,d): a=np.abs(x-path(d)); g=np.clip((a-1.2)/9,0,1)**1.5; return .03+np.clip(d/6,0,1)*np.maximum(-.02,g*(2.0+.5*noise(x*2,d*2,3))+.05*noise(x*9,d*9,4)*np.clip(a/2,.15,1))+np.clip((d-66)/18,0,1)**1.4*2.2
    k.shell(W,H,D,CONCRETE,None,.45,2.2); k.surf(lambda a,b:np.stack([(a*2-1)*W,h((a*2-1)*W,b*D),b*D],-1),150,220,EARTH,1.,-1)
    r=k.r; n=70000; x=r.uniform(-W,W,n)*r.uniform(.08,1,n)**.9; d=r.uniform(1.5,D-1.5,n); a=np.abs(x-path(d)); ok=a>1.0+.25*noise(d*8,x*8,9); x,d,a=x[ok],d[ok],a[ok]; clump=np.clip(.75+.35*noise(x*7,d*7,12),.35,1.4)
    ht=(1.0+1.7*np.clip((a-.8)/5,0,1))*r.uniform(.65,1.25,len(x))*clump; blades=np.c_[x,h(x,d)-.05,-d,ht,r.uniform(0,6.283,len(x)),r.uniform(.05,.5,len(x))]
    return dict(k=k,photos=[hero('orange0',57,D,0,-1.5)]+pair('orange',14,9,24),W=W,H=H,D=D,mirror=None,blades=blades,fog=.009,gain=2.4,contrast=1.15,top=[16,58],inside=lambda x,d:np.abs(x-path(d))<7)
def yellow():
    k=Kit(3);W,H,D=27.,40.,64.; k.shell(W,H,D,CONCRETE,PAVING,.7)
    ds=np.arange(7,58,7.2)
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
    return dict(k=k,photos=[hero('yellow0',32,D)]+pair('yellow',6.2,6.2,13),W=W,H=H,D=D,mirror=0.,ripple=.35,fog=.009,gain=2.2,contrast=1.2)
def green():
    k=Kit(4);W,H,D=26.,40.,66.; k.shell(W,H,D,CONCRETE,WATER,.35); cy=15.
    for i in range(10):
        d=5.5+i*5.9
        for j in range(26):
            a=2*np.pi*j/26+i*.085
            if np.sin(a)<-.80: continue
            R=rot('d',a)@rot('y',.0); L=11.5+1.8*np.sin(a*3+i*.8); k.box(8.6,8.6+L,cy-.11,cy+.11,d-2.35,d+2.35,PLASTER,.8,cell=1.1,bev=.05,R=R,c=(0,cy,d))
    return dict(k=k,photos=[hero('green0',35,D,0,-1.)]+pair('green',11,8.5,20),W=W,H=H,D=D,mirror=0.,ripple=.5,fog=.008,gain=3.4,contrast=1.2)
def cyan():
    k=Kit(6);D=68.;n=7;L=D/n;W=28.;H=54.; a=lambda q:13.4+q*2.15;t=lambda q:39.6+q*2.1
    k.grid((-W,0,0),(2*W,0,0),(0,0,D),(0,1,0),.8,WATER)
    for q in range(n):
        d1=D-q*L;d0=d1-L;w,h=a(q),t(q); k.grid((-w,0,d0),(0,0,L),(0,h,0),(1,0,0),.9,PLASTER,.9);k.grid((w,0,d0),(0,0,L),(0,h,0),(-1,0,0),.9,PLASTER,.9);k.grid((-w,h,d0),(2*w,0,0),(0,0,L),(0,-1,0),.9,PLASTER,.9)
        if q<n-1: W2,h2=a(q+1),t(q+1); k.grid((-W2,0,d0),(W2-w,0,0),(0,h2,0),(0,0,-1),.7,PLASTER,.9);k.grid((w,0,d0),(W2-w,0,0),(0,h2,0),(0,0,-1),.7,PLASTER,.9);k.grid((-w,h,d0),(2*w,0,0),(0,h2-h,0),(0,0,-1),.7,PLASTER,.9)
    k.door(-a(n-1),a(n-1),t(n-1),PLASTER,.9); k.grid((-14,0,D),(28,0,0),(0,41,0),(0,0,-1),2,PLASTER,.5)
    return dict(k=k,photos=[hero('cyan0',39.3,D)]+pair('cyan',15,15,24),W=W,H=H,D=D,mirror=0.,ripple=.8,fog=.007,gain=2.0,contrast=1.25,sat=1.6,inside=lambda x,d:np.abs(x)<a(np.floor((D-d)/L))-.5)
def blue():
    k=Kit(8);W,H,D=36.,20.,92.; k.shell(W,H,D,PLASTER,None,.75,1.6); [k.grid((s_*W,-.16,0),(0,0,D),(0,.17,0),(-s_,0,0),1.6,PLASTER,.75) for s_ in (-1,1)]; k.grid((-W,-.16,D),(2*W,0,0),(0,.17,0),(0,0,-1),1.6,PLASTER,.75); k.grid((-W,-.16,0),(2*W,0,0),(0,.17,0),(0,0,1),1.2,PLASTER,.75); k.grid((-W,-.14,0),(2*W,0,0),(0,0,D),(0,1,0),.9,WATER)
    x=0.
    for i in range(30):                                     # stones to step on, wandering
        d=1.2+i*2.35; x=5.2*np.sin(i*.33)*min(1,i/5); k.box(x-1.0,x+1.0,-.4,k.r.uniform(-.004,.004),d-.95,d+.95,PAVING,k.r.uniform(.9,1.2),cell=.4,bev=.03,R=rot('y',.33*np.cos(i*.33)*min(1,i/5)*.7+k.r.uniform(-.05,.05)))
    w=68.;h=w/ratio('blue0')
    return dict(k=k,photos=[dict(id='blue0',c=[0,H-.06,48.],r=[1,0,0],u=[0,0,-1],w=w,h=h)]+pair('blue',14,14,28),W=W,H=H,D=D,mirror=-.14,ripple=.45,fog=.006,gain=1.7,contrast=1.2,sat=1.1)
def pink():
    k=Kit(9);D=74.;H=32.;W=36.; c=lambda d:9.5*np.sin(np.pi*np.clip(d/D,0,1))**1.0; w=lambda d:12.5+8.2*np.clip((d-22)/(D-22),0,1)**1.4
    k.grid((-W,0,0),(2*W+8,0,0),(0,0,D),(0,1,0),.8,WATER); L=lambda d:c(d)-w(d); R=lambda d:c(d)+w(d)
    for s_ in (-1,1):
        def f(a,b,s_=s_):
            d=a*D;e=1e-3;x0=c(d)+s_*w(d);dx=((c(d+e)+s_*w(d+e))-(c(d-e)+s_*w(d-e)))/(2*e);nx,nd=-s_/np.sqrt(1+dx*dx),s_*dx/np.sqrt(1+dx*dx); sl=d*1.12; y=b*H
            p=.62*np.sin(sl*2.05+.5*np.sin(y*.16+d*.2))+.28*np.sin(sl*4.6+1.3+.35*np.sin(y*.21))+.55*np.sin(sl*.42+s_); p=p*(1-.25*np.exp(-y/3)); return np.stack([x0+nx*p,y-.03,d+nd*p*np.clip(a*20,0,1)*np.clip((1-a)*20,0,1)],-1)
        k.surf(f,430,34,CLOTH,1.,1 if s_<0 else -1)
    k.grid((-W,H,0),(2*W+8,0,0),(0,0,D),(0,-1,0),2.5,CONCRETE,.3); k.grid((-W,0,D),(2*W,0,0),(0,H,0),(0,0,-1),2,CONCRETE,.4); k.door(-W,W,H,CONCRETE,.8)
    return dict(k=k,photos=[hero('pink0',26.6,D)]+pair('pink',7.6,6.2,12.5),W=W,H=H,D=D,mirror=0.,ripple=.25,fog=.007,gain=10.,contrast=1.3,sat=1.75,top=[15,30],inside=lambda x,d:(x>L(d)+1.8)&(x<R(d)-1.8))
def white():
    k=Kit(10);W,H,D=40.,46.,84.; k.shell(W,H,D,PLASTER,None,1.05,2.2)
    def h(x,d): e=np.clip((d-1)/7,0,1)*np.clip((D-d)/6,0,1); q=d+3.2*np.sin(x*.075+.6)+1.1*np.sin(x*.19+d*.05); return .02+e*np.maximum(0,.24*(.5+.5*np.cos(q*1.24))**1.7+.5*np.sin(d*.09+x*.05)*np.clip((np.abs(x)-3)/20,0,1)+.04*np.sin(x*.31+q*.2))
    k.surf(lambda a,b:np.stack([(a*2-1)*W,h((a*2-1)*W,b*D),b*D],-1),150,420,PLASTER,1.1,-1)
    return dict(k=k,photos=[hero('white0',36,D)]+pair('white',17,17,30),W=W,H=H,D=D,mirror=None,fog=.008,gain=2.7,contrast=1.1)
def black():
    k=Kit(14);W,H,D=32.,36.,74.; k.shell(W,H,D,CONCRETE,WATER,.16); pts=[]
    for _ in range(6000):
        x,d=k.r.uniform(-W+3,W-3),k.r.uniform(7,D-7)
        if abs(x)<3.0+d*.17 or any((x-a)**2+((d-b)*.8)**2<20 for a,b in pts): continue
        pts.append((x,d))
        w,t,h=k.r.uniform(.9,1.9),k.r.uniform(.22,.42),k.r.uniform(7,20); k.box(x-w,x+w,-.05,h,d-t,d+t,STEEL,1,cell=.9,bev=.05,R=rot('y',np.arctan2(x,D-d)*.8+k.r.uniform(-.5,.5)))
    return dict(k=k,photos=[hero('black0',28,D,0,-.6)]+pair('black',10,10,22),W=W,H=H,D=D,mirror=0.,ripple=.3,fog=.004,top=[10,33],gain=13.,contrast=1.2,mono=1)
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
    k.grid((-R0-4,H,-56),(2*R0+8,0,0),(0,0,56+R0+4),(0,-1,0),3,CONCRETE,.9)
    # the two straight sides and the wall behind
    for s_ in (-1,1): k.grid((s_*R0,0,-56),(0,0,56-DW),(0,H,0),(-s_,0,0),1.6,CONCRETE,.9)
    k.grid((-R0,0,-56),(2*R0,0,0),(0,H,0),(0,0,1),2,CONCRETE,.9); k.grid((-R0-4,0,-56),(2*R0+8,0,0),(0,0,56+R0+4),(0,1,0),.8,WATER)
    return dict(k=k,photos=[],W=R0+3,H=H,D=R0+3,back=56,mirror=0.,ripple=.55,fog=.010,gain=13.,contrast=1.25,sat=1.5,top=[6,46])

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
        L=np.concatenate(L)
    else: L=np.concatenate([lamps(p,16 if i==0 else 6) for i,p in enumerate(w['photos'])])
    box=np.array([-w['W'],w['mirror'] or 0,-w['D'],w['W'],min(w['H'],60),back],'f4'); cell=.25; wx,wz=int(2*w['W']/cell),int((w['D']+back)/cell); wb=np.array([-w['W'],-w['D'],w['W'],back,-1.,5.],'f4')
    al=np.array([ALB[m] for m in range(7)])[M]*np.clip(T,0,1.2); tmp=f'build/tmp_{name}'
    with open(tmp+'.in','wb') as f: f.write(struct.pack('8i',len(P),len(F),len(L),*G,wx,wz)); [f.write(np.asarray(a,'f4').tobytes()) for a in (box,wb,P,N,np.repeat(al[:,None],3,1))]; f.write(F.astype('i4').tobytes()); f.write(L.tobytes())
    msg=subprocess.run([os.path.abspath('build/light.exe'),tmp+'.in',tmp+'.out',str(rays)],capture_output=True,text=True); 
    if msg.returncode: raise SystemExit(name+' light failed '+msg.stderr)
    b=np.fromfile(tmp+'.out','f4'); n=len(P); C=b[:n*3].reshape(-1,3); see=b[n*3:n*4]; ng=G[0]*G[1]*G[2]; A=b[n*4:n*4+ng*3].reshape(-1,3); g=b[n*4+ng*3:].reshape(wz,wx); os.remove(tmp+'.in'); os.remove(tmp+'.out')
    x=np.linspace(-w['W'],w['W'],wx,endpoint=False)+cell/2; d=-(np.linspace(-w['D'],back,wz,endpoint=False)+cell/2); X,Dd=np.meshgrid(x,d)
    if 'inside' in w: g=np.where(w['inside'](X,Dd),g,-99)
    lo=np.minimum(P.min(0),box[:3]);hi=P.max(0);sc=(hi-lo).max()/65534; q=np.zeros((n,4),'i2'); q[:,:3]=np.round((P-lo)/sc)-32767; q[:,3]=np.clip(T*8000,0,32000); nn=np.zeros((n,4),'i1'); nn[:,:3]=np.round(N*127); nn[:,3]=M; li=np.c_[C,see].astype('f2')
    parts=dict(pos=q,nrm=nn,lit=li,idx=F.astype('u4'),air=np.c_[A,np.ones(ng)].astype('f2'),walk=np.clip(np.where(g<-50,-32000,g*1000),-32000,32000).astype('i2'))
    if 'blades' in w: parts['blades']=w['blades'].astype('f4')
    if 'cards' in w: c=np.array(w['cards'],'f4'); c[:,2]*=-1; parts['cards']=c
    head=dict(name=name,photos=w['photos'],lo=(lo+32767*sc).tolist(),sc=float(sc),box=box.tolist(),grid=G,walk=[wx,wz,cell,-w['W'],-w['D']],W=w['W'],H=w['H'],D=w['D'],arrays={}); [head.__setitem__(a,w.get(a)) for a in ('mirror','ripple','fog','gain','contrast','mono','sat','top')]
    at=0;blob=b''
    for a,v in parts.items():
        raw=v.tobytes(); raw+=b'\0'*(-len(raw)%4); head['arrays'][a]=[at,v.size,{'i2':'Int16','i1':'Int8','f2':'Uint16','u4':'Uint32','f4':'Float32'}[v.dtype.str[1:]]]; blob+=raw; at+=len(raw)
    A3=A.reshape(G[2],G[1],G[0],3); z=int(G[2]*(1-3./(w['D']+back))); head['doorlight']=A3[z,:max(1,int(G[1]*DH/w['H'])),G[0]//2-1:G[0]//2+1].mean(1).tolist() if name!='hall' else None
    j=json.dumps(head); json.dump(head,open(f'build/{name}.json','w')); j=j.encode(); j+=b' '*(-len(j)%4); z=gzip.compress(struct.pack('I',len(j))+j+blob,6); open(f'docs/data/{name}.bin','wb').write(z)
    print(f"{name:7} {msg.stdout.strip()} | light {np.percentile(C.max(1),[50,95]).round(3)} | {len(z)/1e6:.1f} MB | {time.time()-t:.0f} s",flush=True)
if __name__=='__main__':
    a=sys.argv[1:]; rays=next((int(x[5:]) for x in a if x.startswith('rays=')),160); names=[x for x in a if '=' not in x] or ['all']; names=ORDER+['hall'] if names==['all'] else names
    for n in names: bake(n,rays)
