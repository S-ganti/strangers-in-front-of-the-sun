"""Small modelling kit. Everything is written as x (right), y (up), d (distance walked in from the door)."""
import numpy as np
CONCRETE,PAVING,WATER,STEEL,PLASTER,EARTH,CLOTH,CARVED,FALLEN=range(9)
ALB={CONCRETE:.42,PAVING:.16,WATER:.02,STEEL:.03,PLASTER:.80,EARTH:.10,CLOTH:.62,CARVED:.62,FALLEN:.62}
def unit(a): a=np.asarray(a,float); return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
class Kit:
    def __init__(s,seed=7): s.P=[];s.N=[];s.F=[];s.M=[];s.T=[];s.n=0;s.r=np.random.default_rng(seed)
    def add(s,P,N,F,mat,tone=1.):
        P=np.asarray(P,float).reshape(-1,3);N=np.asarray(N,float).reshape(-1,3);F=np.asarray(F,int).reshape(-1,3)
        s.P.append(P);s.N.append(N);s.F.append(F+s.n);s.M.append(np.full(len(P),mat));s.T.append(np.broadcast_to(np.asarray(tone,float),(len(P),)).copy());s.n+=len(P)
    @staticmethod
    def quads(nu,nv):
        i=(np.arange(nu)[:,None]*(nv+1)+np.arange(nv)).ravel(); return np.r_[np.c_[i,i+nv+1,i+nv+2],np.c_[i,i+nv+2,i+1]]
    def grid(s,o,u,v,n,cell,mat,tone=1.):
        o,u,v=(np.asarray(a,float) for a in (o,u,v)); nu=max(1,int(np.ceil(np.linalg.norm(u)/cell)));nv=max(1,int(np.ceil(np.linalg.norm(v)/cell)))
        a=np.linspace(0,1,nu+1)[:,None,None];b=np.linspace(0,1,nv+1)[None,:,None]; s.add(o+a*u+b*v,np.tile(n,((nu+1)*(nv+1),1)),s.quads(nu,nv),mat,tone)
    def surf(s,f,nu,nv,mat,tone=1.,flip=1):
        """f(a,b)->points, a,b in 0..1; soft normals from the surface itself"""
        a,b=np.meshgrid(np.linspace(0,1,nu+1),np.linspace(0,1,nv+1),indexing='ij'); e=1e-4; p=f(a,b); n=unit(np.cross(f(a+e,b)-f(a-e,b),f(a,b+e)-f(a,b-e)))*flip; s.add(p,n,s.quads(nu,nv),mat,tone); return p
    def box(s,x0,x1,y0,y1,d0,d1,mat,tone=1.,cell=1.5,bev=.03,R=None,c=None,skip=''):
        """a block with worn edges; R turns it about c"""
        lo=np.array([x0,y0,d0],float);hi=np.array([x1,y1,d1],float);bev=min(bev,(hi-lo).min()*.3); I=np.eye(3) if R is None else np.asarray(R); c=(lo+hi)/2 if c is None else np.asarray(c,float); tr=lambda p:(np.asarray(p,float)-c)@I.T+c; nn=lambda n:np.asarray(n,float)@I.T
        for ax in range(3):
            i,j=[k for k in range(3) if k!=ax]
            for sg in (0,1):
                if 'xyd'[ax]+'-+'[sg] in skip: continue
                o=lo.copy();o[ax]=(lo,hi)[sg][ax];o[i]+=bev;o[j]+=bev;u=np.zeros(3);v=np.zeros(3);u[i]=hi[i]-lo[i]-2*bev;v[j]=hi[j]-lo[j]-2*bev;n=np.zeros(3);n[ax]=2*sg-1; s.grid(tr(o),nn(u),nn(v),nn(n),cell,mat,tone)
        for ax in range(3):       # the worn edges run along ax
            i,j=[k for k in range(3) if k!=ax]
            for si in (0,1):
                for sj in (0,1):
                    if 'xyd'[i]+'-+'[si] in skip or 'xyd'[j]+'-+'[sj] in skip: continue
                    a=lo.copy();a[ax]+=bev;a[i]=(lo[i],hi[i])[si];a[j]=(lo[j]+bev,hi[j]-bev)[sj];b=a.copy();b[i]=(lo[i]+bev,hi[i]-bev)[si];b[j]=(lo[j],hi[j])[sj];u=np.zeros(3);u[ax]=hi[ax]-lo[ax]-2*bev;n=np.zeros(3);n[i]=2*si-1;n[j]=2*sj-1; s.grid(tr(a),nn(u),nn(b-a),nn(unit(n)),cell,mat,tone*1.15)
    def tube(s,a,b,r,mat,seg=6,cell=2.,tone=1.):
        a,b=np.asarray(a,float),np.asarray(b,float);L=np.linalg.norm(b-a);w=(b-a)/L;q=unit(np.cross(w,[0,1,0] if abs(w[1])<.9 else [1,0,0]));t=np.cross(w,q);n=max(1,int(np.ceil(L/cell)));th=np.linspace(0,2*np.pi,seg+1);ring=np.cos(th)[:,None]*q+np.sin(th)[:,None]*t
        k=np.linspace(0,1,n+1)[:,None,None]; s.add(a+k*(b-a)+ring[None]*r,np.tile(ring,(n+1,1,1)),s.quads(n,seg),mat,tone)
    def door(s,x0,x1,H,mat,tone=1.,cell=1.2,w=1.5,h=20.,d=0.):
        """the wall you came through, with its opening"""
        n=(0,0,1); s.grid((x0,0,d),(-w-x0,0,0),(0,H,0),n,cell,mat,tone); s.grid((w,0,d),(x1-w,0,0),(0,H,0),n,cell,mat,tone)
        if H>h: s.grid((-w,h,d),(2*w,0,0),(0,H-h,0),n,cell,mat,tone)
    def shell(s,W,H,D,mat,floor=None,tone=1.,cell=1.6,top=True,fc=.8):
        s.grid((-W,0,0),(0,0,D),(0,H,0),(1,0,0),cell,mat,tone); s.grid((W,0,0),(0,0,D),(0,H,0),(-1,0,0),cell,mat,tone); s.grid((-W,0,D),(2*W,0,0),(0,H,0),(0,0,-1),cell,mat,tone); s.door(-W,W,H,mat,tone,cell)
        if top: s.grid((-W,H,0),(2*W,0,0),(0,0,D),(0,-1,0),cell*1.5,mat,tone)
        if floor is not None: s.grid((-W,0,0),(2*W,0,0),(0,0,D),(0,1,0),fc,floor,1.)
    def done(s):
        P=np.concatenate(s.P);N=unit(np.concatenate(s.N));F=np.concatenate(s.F);P=P*[1,1,-1];N=N*[1,1,-1]
        g=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);ok=np.linalg.norm(g,axis=1)>1e-9;F=F[ok];g=g[ok];bad=(g*N[F].sum(1)).sum(1)<0;F[bad]=F[bad][:,[0,2,1]]
        return P,N,F,np.concatenate(s.M).astype(int),np.concatenate(s.T)
def rot(ax,a):
    c,s_=np.cos(a),np.sin(a); return np.array({'x':[[1,0,0],[0,c,-s_],[0,s_,c]],'y':[[c,0,s_],[0,1,0],[-s_,0,c]],'d':[[c,-s_,0],[s_,c,0],[0,0,1]]}[ax])
