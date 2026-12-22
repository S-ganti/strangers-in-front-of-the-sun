"""The Ring, sculpted in Blender after the carved wheel of Samay Chakra: ten wheels for ten rooms, and between them strangers in front of a sun.
Half of the ring is carved as a straight strip, worn, cracked, and photographed from straight above as relief maps for the walk.
The face is carved one scene at a time, because the whole of it does not fit into 16 GB of memory:
blender -b --python build/ring.py -- face 8200 0     (then 1 2 3 4; 'model' instead of the number only keeps the uncarved model in ../strangers-blender/Ring.blend)
blender -b --python build/ring.py -- rim 4096"""
import bpy,numpy as np,sys,os,math,time
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); arg=sys.argv[sys.argv.index('--')+1:]; WHAT=arg[0]; PX=int(arg[1]) if len(arg)>1 else 4096; PART=arg[2] if len(arg)>2 else None; t0=time.time()
SEG=2*math.pi*21.75/10; NS=5 if WHAT=='face' else 2; L=NS*SEG; Q=NS/2; H=4.5 if WHAT=='face' else 3.0; W0,W1=(int(PART)*SEG,int(PART)*SEG+SEG) if PART and PART.isdigit() else (0,L); A0,A1=(W0-.7,W1+.7) if PART and PART.isdigit() else (-1.5,L+1.5); r=np.random.default_rng(21)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; parts=[]
def mesh(n,V,F):
    x=np.asarray(V,float)[:,0]
    if x.max()<A0 or x.min()>A1: return      # not in the piece being carved now
    me=bpy.data.meshes.new(n); me.from_pydata(np.asarray(V,float).tolist(),[],np.asarray(F,int).tolist() if not isinstance(F,list) else F); me.update(); o=bpy.data.objects.new(n,me); sc.collection.objects.link(o); parts.append(o); return o
def tube(n,P,seg=20,flat=1.):        # closed body of revolution along +x: P = [(distance, radius)]
    P=np.asarray(P,float); a=np.linspace(0,2*np.pi,seg,endpoint=False); V=np.concatenate([np.c_[np.full(seg,x),q*np.cos(a),q*np.sin(a)*flat] for x,q in P]); k=len(P); F=[[i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j] for i in range(k-1) for j in range(seg)]+[list(range(seg))[::-1],[(k-1)*seg+j for j in range(seg)]]; return V,F
def ball(c,s,rot=0.,tip=0.,nu=20,nv=12): # a leaf, a pearl, a hub: an ellipsoid that can be drawn to a point at its outer end
    u=np.linspace(0,2*np.pi,nu,endpoint=False); v=np.linspace(-np.pi/2,np.pi/2,nv+1)[1:-1]; V=[[0,0,-1]]+[[np.cos(b)*np.cos(a),np.cos(b)*np.sin(a),np.sin(b)] for b in v for a in u]+[[0,0,1]]; V=np.array(V,float); y=np.clip(V[:,1],0,1); V[:,0]*=1-tip*y**1.6; V=V*s; c_,s_=np.cos(rot),np.sin(rot); V=np.c_[V[:,0]*c_-V[:,1]*s_,V[:,0]*s_+V[:,1]*c_,V[:,2]]+c
    m=nv-1; F=[[0,1+(j+1)%nu,1+j] for j in range(nu)]+[[1+i*nu+j,1+i*nu+(j+1)%nu,1+(i+1)*nu+(j+1)%nu,1+(i+1)*nu+j] for i in range(m-1) for j in range(nu)]+[[len(V)-1,1+(m-1)*nu+j,1+(m-1)*nu+(j+1)%nu] for j in range(nu)]; return V,F
def ring(c,R,q,flat=1.,nu=120,nv=14): u=np.linspace(0,2*np.pi,nu,endpoint=False); v=np.linspace(0,2*np.pi,nv,endpoint=False); V=np.array([[(R+q*np.cos(b))*np.cos(a),(R+q*np.cos(b))*np.sin(a),q*np.sin(b)*flat] for a in u for b in v])+c; F=[[i*nv+j,((i+1)%nu)*nv+j,((i+1)%nu)*nv+(j+1)%nv,i*nv+(j+1)%nv] for i in range(nu) for j in range(nv)]; return V,F
def bar(P): P=np.asarray(P,float); k=len(P); V=np.concatenate([np.c_[np.full(k,x),P] for x in (A0,A1)]); return V,[[j,(j+1)%k,k+(j+1)%k,k+j] for j in range(k)]+[list(range(k))[::-1],[k+j for j in range(k)]]     # a moulding that runs the whole length
def box(x0,x1,y0,y1,z0,z1): V=[[x,y,z] for x in (x0,x1) for y in (y0,y1) for z in (z0,z1)]; return V,[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]
def slab(f,x0,x1,y0,y1,step,low=-.5):    # a carved panel: height f(x,y) on top of a solid block
    nx,ny=int((x1-x0)/step),int((y1-y0)/step); x=np.linspace(x0,x1,nx+1); y=np.linspace(y0,y1,ny+1); X,Y=np.meshgrid(x,y,indexing='ij'); Z=f(X,Y); q=(nx+1)*(ny+1); V=np.r_[np.c_[X.ravel(),Y.ravel(),Z.ravel()],np.c_[X.ravel(),Y.ravel(),np.full(q,low)]]; i=(np.arange(nx)[:,None]*(ny+1)+np.arange(ny)).ravel(); top=np.c_[i,i+ny+1,i+ny+2,i+1]; id=lambda a,b:a*(ny+1)+b
    e=[id(a,0) for a in range(nx+1)]+[id(nx,b) for b in range(1,ny+1)]+[id(a,ny) for a in range(nx-1,-1,-1)]+[id(0,b) for b in range(ny-1,0,-1)]; e=np.array(e); n=np.roll(e,-1); return V,np.r_[top,top[:,::-1]+q,np.c_[e,e+q,n+q,n]]
def soft(N,beta,seed):         # noise that closes on itself along the ring
    N=int(N*Q)//8*8; q=np.random.default_rng(seed); ny=N//4; f=np.fft.rfft2(q.standard_normal((ny,N))); kx=np.fft.rfftfreq(N,1/N)[None]; ky=np.fft.fftfreq(ny,1/ny)[:,None]*(L/(2*H)); k=np.sqrt(kx*kx+ky*ky); k[0,0]=1; g=np.fft.irfft2(f*k**-beta*(k>3*Q),s=(ny,N)); return g/g.std()
def at(g,x,y): ny,nx=g.shape; u=(x/L%1)*nx; v=(y/(2*H)%1)*ny; i=u.astype(int)%nx; j=v.astype(int)%ny; a=u-np.floor(u); b=v-np.floor(v); i1=(i+1)%nx; j1=(j+1)%ny; return (g[j,i]*(1-a)+g[j,i1]*a)*(1-b)+(g[j1,i]*(1-a)+g[j1,i1]*a)*b
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
if WHAT=='face':
    FG=np.load('build/figures.npz')
    mesh('Mouldings inner',*bar([(-.4,-.6),(-.4,.02),(0,.10),(.05,.18),(.17,.18),(.22,.10),(.24,.0),(.30,.0),(.31,-.02),(.62,-.02),(.63,.09),(.70,.09),(.72,-.10),(.80,-.10),(.80,-.6)]))
    mesh('Mouldings outer',*bar([(3.58,-.6),(3.58,-.10),(3.66,-.10),(3.67,.09),(3.75,.09),(3.76,-.03),(4.07,-.03),(4.08,.0),(4.13,.0),(4.15,.12),(4.20,.20),(4.40,.20),(4.46,.12),(4.9,.02),(4.9,-.6)]))
    n=round(L/.36)
    for i in range(-3,n+3): x=(i+.5)*L/n; mesh('Petal',*ball((x,.40,-.02),(.165,.20,.10),0,.75)); mesh('Petal',*ball((x+.18,.37,-.03),(.10,.15,.07),0,.75))
    n=round(L/.42)
    for i in range(-3,n+3): x=(i+.5)*L/n; mesh('Block',*box(x-.14,x+.14,3.80,4.03,-.3,.085))
    P={}
    # five scenes: which figure, how wide, where its middle and its foot are, how proud it stands
    P={0:[('two',4.55,0,.80,.27),('flock',3.1,-3.45,1.55,.15),('birds',3.1,3.45,1.85,.15)],1:[('boat',4.7,0,1.30,.26)],2:[('one',1.34,0,.80,.27),('reeds',4.4,-2.9,.72,.13),('reeds',4.4,2.9,.72,.13),('birds',3.0,-3.3,2.0,.13)],
       3:[('crane',9.6,0,2.30,.17),('men',9.6,0,.72,.17)],4:[('reeds',5.2,-2.5,.72,.15),('reeds',5.2,2.5,.72,.15),('birds',3.6,-3.1,1.95,.16),('flock',3.3,3.3,1.7,.16)]}
    def field(X,Y):                 # the ground of the relief, the suns and the strangers
        z=np.full(X.shape,-.10)
        for q in range(-1,NS+1):
            cx=q*SEG; dx=X-cx; near=np.abs(dx)<SEG/2-1.8; d=np.hypot(dx,Y-2.35); a=np.arctan2(Y-2.35,dx); z=np.where(d<1.10,-.045+.035*np.sqrt(np.clip(1-(d/1.10)**2,0,1)),z); ray=np.abs((a/(2*np.pi)*36)%1-.5)*2; out=1.18+.17*(1-ray)**.8; z=np.where((d>1.14)&(d<out+.06),np.maximum(z,-.10+.055*sm(out+.02,out-.03,d)),z)
            beam=np.abs((a/(2*np.pi)*72)%1-.5)*2*np.pi*d/72; dash=np.sin(d*5.1+np.floor(a/(2*np.pi)*72)*2.4)>-.35; z=np.where(near&(d>1.46)&dash,z-.022*np.exp(-(beam/.016)**2),z)     # thin cut lines: light leaving the sun
            if q%NS==1: wy=np.where(Y<1.62,Y+.035*np.sin(dx*2.1+Y*4)+.02*np.sin(dx*5.3+1),9); wave=np.abs((wy/.115)%1-.5)*.115; z=np.where(near&(Y<1.60),-.085+.030*np.cos(wave/.115*2*np.pi)**2*(.4+.6*(np.sin(dx*1.3+np.floor(wy/.115)*2.2)>-.3)),z)
            for nm,wide,ox,foot,proud in P[q%NS]:
                g=FG[nm]; h,w=g.shape; hi=wide*h/w; u=((dx-ox)/wide+.5)*(w-1); v=(1-(Y-foot)/hi)*(h-1); ok=near&(u>0)&(u<w-1)&(v>0)&(v<h-1); i=np.clip(u.astype(int),0,w-2); j=np.clip(v.astype(int),0,h-2); fu=u-i; fv=v-j; s=(g[j,i]*(1-fu)+g[j,i+1]*fu)*(1-fv)+(g[j+1,i]*(1-fu)+g[j+1,i+1]*fu)*fv; z=np.where(ok&(s>.02),np.maximum(z,-.10+proud*s),z)
        return z
    mesh('Strangers',*slab(field,A0,A1,.74,3.64,.012))
    for i in range(-4,36*NS+4):      # the year: 360 marks round the whole ring, a longer one with a pearl for each of the twelve months
        x=i*SEG/36; m=i%30==0; mesh('Mark',*box(x-(.040 if m else .018),x+(.040 if m else .018),4.17 if m else 4.24,4.44,-.2,.275 if m else .235))
        if m: mesh('Mark',*ball((x,4.12,.15),(.085,.085,.08)))
    for q in range(-1,NS+1):        # the wheels
        cx=(q+.5)*SEG; c=(cx,2.19,-.02)
        V,F=tube('d',[(0,1.40),(.02,1.40)],96); mesh('Wheel dish',np.c_[cx-V[:,2],2.19+V[:,1],V[:,0]-.09],F)
        mesh('Wheel rim',*ring(c,1.31,.10)); mesh('Wheel rim',*ring(c,1.04,.055)); mesh('Wheel band',*ring((cx,2.19,-.06),1.175,.09,.5))
        for k in range(32): a=2*np.pi*(k+.5)/32; mesh('Leaf',*ball((cx+1.175*np.cos(a),2.19+1.175*np.sin(a),.0),(.055,.075,.05),a-np.pi/2,.7,12,8))
        for k in range(8):          # turned spokes, each with a swelling and two collars
            a=2*np.pi*k/8+np.pi/8; V,F=tube('s',[(.26,.075),(.34,.062),(.38,.085),(.42,.085),(.46,.06),(.58,.078),(.70,.095),(.82,.075),(.90,.055),(.94,.08),(.98,.08),(1.02,.065),(1.06,.065)],16); V=np.c_[V[:,0]*np.cos(a)-V[:,1]*np.sin(a),V[:,0]*np.sin(a)+V[:,1]*np.cos(a),V[:,2]]+c; mesh('Spoke',V,F); a+=np.pi/8; mesh('Leaf',*ball((cx+.93*np.cos(a),2.19+.93*np.sin(a),-.05),(.07,.13,.06),a+np.pi/2,.85))
        mesh('Hub',*ring(c,.27,.05)); mesh('Hub',*ball((cx,2.19,.03),(.15,.15,.12)))
        for k in range(12): a=2*np.pi*k/12; mesh('Leaf',*ball((cx+.19*np.cos(a),2.19+.19*np.sin(a),.02),(.045,.075,.06),a-np.pi/2,.8,12,8))
        for k in range(24): a=2*np.pi*(k+.5)/24; mesh('Pearl',*ball((cx+.62*np.cos(a),2.19+.62*np.sin(a),-.07),(.022,.022,.03),0,0,8,6))
        for s in (-1,1):            # a palmette in each corner
            for t in (-1,1):
                for b,f in ((-.42,.8),(0,1.),(.42,.8)): a=np.arctan2(t*1.,s*1.)+b; mesh('Leaf',*ball((cx+s*1.30+.15*f*np.cos(a),2.19+t*1.17+.15*f*np.sin(a),-.05),(.055,.17*f,.07),a-np.pi/2,.8,12,8))
                mesh('Leaf',*ball((cx+s*1.28,2.19+t*1.15,-.04),(.05,.05,.06),0,0,10,8))
        for s in (-1,1): mesh('Post',*box(cx+s*1.72-.10,cx+s*1.72+.10,.74,3.64,-.4,.03)); mesh('Post',*box(cx+s*1.72-.035,cx+s*1.72+.035,.9,3.48,-.4,.065))
else:
    mesh('Edges',*bar([(-.4,-.6),(-.4,.05),(.0,.12),(.22,.12),(.24,.03),(.36,.03),(.38,-.0),(.5,-.0),(.5,-.6)])); mesh('Edges',*bar([(2.5,-.6),(2.5,.0),(2.62,.0),(2.64,.03),(2.76,.03),(2.78,.12),(3.0,.12),(3.4,.05),(3.4,-.6)])); mesh('Ground',*bar([(.4,-.6),(.4,-.13),(2.6,-.13),(2.6,-.6)])); n=20
    for i in range(-1,n+1):
        x=(i+.5)*L/n; mesh('Rib',*box(x-L/n/2-.10,x-L/n/2+.10,.45,2.55,-.4,.0)); m=i%10
        if i%2:                      # every second panel is the moon, five of its faces, from thin to full
            ph=np.cos(np.pi*((m//2)+.8)/5.2)
            def moon(X,Y,x=x,ph=ph): u=(X-x)/.40; v=(Y-1.5)/.40; r2=u*u+v*v; lit=u>ph*np.sqrt(np.clip(1-v*v,0,1)); return np.where(r2<1,np.where(lit,-.10+.13*np.sqrt(np.clip(1-r2,0,1)),-.165),-.128)
            mesh('Moon',*slab(moon,x-.46,x+.46,1.04,1.96,.012)); mesh('Moon',*ring((x,1.5,-.12),.44,.028,1.,48,8)); continue
        mesh('Sun',*ball((x,1.5,-.14),(.27,.27,.10),0,0,32,14))
        for k in range(16): a=2*np.pi*k/16; mesh('Ray',*ball((x+.385*np.cos(a),1.5+.385*np.sin(a),-.13),(.028,.075,.045),a-np.pi/2,.7,10,8))
print('modelled',len(parts),round(time.time()-t0),'s',flush=True)
for o in bpy.data.objects: o.select_set(True)
bpy.context.view_layer.objects.active=parts[0]
if PART=='model': bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('../strangers-blender/Ring.blend'),compress=True); sys.exit()
bpy.ops.object.join(); o=bpy.context.object; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
m=o.modifiers.new('one stone','REMESH'); m.mode='VOXEL'; m.voxel_size=.0095 if PX>3000 else .024; m.adaptivity=0; dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); n=len(me.vertices); print('one stone',n,round(time.time()-t0),'s',flush=True)
co=np.empty(n*3,'f4'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); x,y,z=co.T
# time: the high places are rubbed smooth, in patches; edges chip; cracks run across
wear=sm(-.1,1.3,at(soft(2048,1.7,1),x,y)); S=bpy.data.objects.new('S',me); sc.collection.objects.link(S); bpy.data.objects.remove(o); g=S.vertex_groups.new(name='wear')
for k in range(1,11): ix=np.nonzero((wear>k/10-.05)&(wear<=k/10+.05))[0]; g.add(ix.tolist(),k/10,'REPLACE')
q=S.modifiers.new('rubbed','SMOOTH'); q.factor=.9; q.iterations=34 if PX>3000 else 8; q.vertex_group='wear'; q=S.modifiers.new('hand','SMOOTH'); q.factor=.5; q.iterations=2; dg=bpy.context.evaluated_depsgraph_get(); mf=bpy.data.meshes.new_from_object(S.evaluated_get(dg)); S.modifiers.clear(); S.data=mf; mf.vertices.foreach_get('co',co.reshape(-1)) if False else None
a=np.empty(n*3,'f4'); mf.vertices.foreach_get('co',a); co=a.reshape(-1,3); x,y,z=co[:,0],co[:,1],co[:,2]; up=z>-.3
big,mid,fine=at(soft(2048,1.9,2),x,y),at(soft(4096,1.35,3),x,y),at(soft(4096,.8,4),x,y); d=.012*big+.006*mid+.0022*fine
chip=sm(1.35,1.9,at(soft(4096,1.25,5),x,y))*sm(-.02,.12,z); d-=.075*chip*(1+.5*mid)
c=np.zeros(n)
CR=[]
for k in range(5 if NS<3 else 10):                 # cracks: a wandering line, thin, deeper in the middle
    X=r.uniform(0,L); Yc=np.linspace(-.2,H+.2,240); Xc=X+np.cumsum(r.normal(0,.035,240))+r.uniform(-.6,.6)*(Yc/H); lo,hi=(r.uniform(-.2,H*.5),H+.2) if k%2 else (-.2,r.uniform(H*.5,H)); CR.append((Yc,Xc,lo,hi)); w=np.interp(y,Yc,Xc); e=np.abs((x-w+L/2)%L-L/2); c=np.maximum(c,np.exp(-(e/.011)**2)*sm(lo-.1,lo+.4,y)*sm(hi+.1,hi-.4,y))
d-=.05*c; co[:,2]+=np.where(up,d,0); mf.vertices.foreach_set('co',co.ravel()); mf.update(); mf.shade_smooth(); print('worn',round(time.time()-t0),'s',flush=True)
# seen from straight above: height, slope, and how much sky each point sees
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=W1-W0; cam.clip_end=20; C=bpy.data.objects.new('c',cam); C.location=((W0+W1)/2,H/2,8); sc.collection.objects.link(C); sc.camera=C
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.render.resolution_x=round(PX*(W1-W0)/L); sc.render.resolution_y=round(PX*H/L); sc.render.resolution_percentage=100; sc.view_settings.view_transform='Raw'; sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_depth='32'; sc.cycles.use_denoising=False; sc.cycles.pixel_filter_type='GAUSSIAN'; sc.cycles.filter_width=1.2
M=bpy.data.materials.new('m'); M.use_nodes=True; T=M.node_tree; T.nodes.clear(); out=T.nodes.new('ShaderNodeOutputMaterial'); em=T.nodes.new('ShaderNodeEmission'); T.links.new(em.outputs[0],out.inputs[0]); mf.materials.clear(); mf.materials.append(M); geo=T.nodes.new('ShaderNodeNewGeometry'); ao=T.nodes.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value=.45; ao.samples=12; R={}
for nm,sock,spp in (('pos',geo.outputs['Position'],8),('nrm',geo.outputs['Normal'],8),('ao',ao.outputs['AO'],10)):
    for l in list(em.inputs[0].links): T.links.remove(l)
    T.links.new(sock,em.inputs[0]); sc.cycles.samples=spp; f=os.path.abspath(f'build/tmp_{WHAT}{PART or ""}_{nm}.exr'); sc.render.filepath=f; bpy.ops.render.render(write_still=True); I=bpy.data.images.load(f); w,h=I.size; b=np.empty(w*h*4,'f4'); I.pixels.foreach_get(b); R[nm]=b.reshape(h,w,4)[:,:,:3]; os.remove(f); print(nm,R[nm].min().round(3),R[nm].max().round(3),round(time.time()-t0),'s',flush=True)
# where the light inside the stone comes out: along the cracks, round each sun, in each hub, and at the twelve months
h,w=R['pos'].shape[:2]; X=(W0+(np.arange(w)+.5)/w*(W1-W0))[None]; Y=((np.arange(h)+.5)/h*H)[:,None]; G=np.zeros((h,w))
for Yc,Xc,lo,hi in CR: e=np.abs((X-np.interp(Y,Yc,Xc)+L/2)%L-L/2); G=np.maximum(G,(np.exp(-(e/.020)**2)+.22*np.exp(-e/.13))*sm(lo-.1,lo+.4,Y)*sm(hi+.1,hi-.4,Y))
if WHAT=='face':
    for q in range(-1,NS+1): d=np.hypot(X-q*SEG,Y-2.35); G=np.maximum(G,.85*np.exp(-((d-1.13)/.022)**2)+.16*np.exp(-np.abs(d-1.13)/.10)); d=np.hypot(X-(q+.5)*SEG,Y-2.19); G=np.maximum(G,.8*np.exp(-((d-.33)/.03)**2)+.15*np.exp(-np.abs(d-.33)/.10))
    G*=np.where(R['pos'][:,:,2]>.0,.12,1)
else:
    for i in range(-1,21): d=np.hypot(X-(i+.5)*L/20,Y-1.5); G=np.maximum(G,.5*np.exp(-((d-(.49 if i%2 else .30))/.02)**2)+.10*np.exp(-np.abs(d-.45)/.08))
np.savez_compressed(f'build/ring_{WHAT}{PART or ""}.npz',z=R['pos'][:,:,2].astype('f2'),n=R['nrm'][:,:,:2].astype('f2'),ao=R['ao'][:,:,0].astype('f2'),g=G.astype('f2'))
