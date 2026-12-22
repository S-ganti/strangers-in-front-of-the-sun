"""Everything cut into the ceilings and walls besides the writings, in one picture of 2048 x 4096. python build/lore.py
top half     the ceiling of the hall: the figure the sun draws in the sky when it is marked at the same clock hour every day of a year, with a lit point
             for each day on which one of the thirty photographs was taken, inside a ring of 365 days and twelve months, and a line to each of the ten doors
below        nine scenes, one for each wall between two doors: the sun crosses them from left to right while the people of the photographs go about their day
beside them  the name of the exhibition, for the wall beside the inside of every door
bottom       ten seals, one for each room, over the inside of its door
Also writes build/lore.json: the days between the first and the last photograph of each room, scratched into the wall beside its door."""
import numpy as np,json,os,datetime as dt
from PIL import Image,ImageFilter
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); FG=np.load('build/figures.npz'); ST=json.load(open('build/stories.json',encoding='utf8')); ORDER=['mono','red','orange','yellow','green','cyan','blue','pink','white','black']
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); O=np.zeros((4096,2048),'f4'); rng=np.random.default_rng(6)
line=lambda d,w,px:np.clip((w/2-np.abs(d))/px+.5,0,1)          # d, w and the size of a pixel in the same unit
def seg(X,Y,a,b,w,px): ax,ay=a;bx,by=b; t=np.clip(((X-ax)*(bx-ax)+(Y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2+1e-12),0,1); return line(np.hypot(X-ax-t*(bx-ax),Y-ay-t*(by-ay)),w,px)
def fig(n,w,crop=None):
    a=np.clip(FG[n]*1.5,0,1); H,W=a.shape
    if crop: a=a[int(crop[1]*H):int(crop[3]*H),int(crop[0]*W):int(crop[2]*W)]
    return np.asarray(Image.fromarray((a*255).astype('u1')).resize((int(w),max(1,int(w*a.shape[0]/a.shape[1]))),Image.LANCZOS),float)/255
def put(P,a,x,y,k=1.):         # a figure with the middle of its foot at x,y; what hangs over the edge is cut
    h,w=a.shape; x=int(x-w/2); y=int(y-h); x0,x1=max(0,x),min(P.shape[1],x+w); y0,y1=max(0,y),min(P.shape[0],y+h)
    if x1>x0 and y1>y0: P[y0:y1,x0:x1]=np.maximum(P[y0:y1,x0:x1],k*a[y0-y:y1-y,x0-x:x1-x])

# ---- the sun's year (72 metres across; up in the picture is towards the middle door)
N=2048; M=72.; px=M/N; Y,X=np.mgrid[0:N,0:N].astype('f4'); X=(X+.5)*px-M/2; Y=M/2-(Y+.5)*px; r=np.hypot(X,Y); a=np.arctan2(X,Y)
def sun(day):                  # equation of time and declination (Spencer 1971), in degrees of sky
    g=2*np.pi*(day-1)/365; dec=.006918-.399912*np.cos(g)+.070257*np.sin(g)-.006758*np.cos(2*g)+.000907*np.sin(2*g)-.002697*np.cos(3*g)+.00148*np.sin(3*g)
    eq=229.18*(.000075+.001868*np.cos(g)-.032077*np.sin(g)-.014615*np.cos(2*g)-.040849*np.sin(2*g)); return eq/4,np.rad2deg(dec)
K=.86      # summer lies towards the entrance: that is up, for someone who walks in and looks at the ceiling
at=lambda d:(sun(d)[0]*K,-sun(d)[1]*K); P=np.zeros((N,N),'f4')
def near(x,y,s): i0,i1=int((M/2-y-s)/px),int((M/2-y+s)/px); j0,j1=int((x-s+M/2)/px),int((x+s+M/2)/px); return np.s_[i0:i1,j0:j1]
for d in range(1,366,2): p,q=at(d),at(d+1); w=near(*p,1.); P[w]=np.maximum(P[w],.50*seg(X[w],Y[w],p,q,.10,px))
for d in range(1,366,7): x,y=at(d); w=near(x,y,1.); P[w]=np.maximum(P[w],.6*np.clip((.17-np.hypot(X[w]-x,Y[w]-y))/px+.5,0,1))
for q in (23.44*K,0,-23.44*K): P=np.maximum(P,.34*line(Y-q,.055,px)*sm(17.2,16.6,np.abs(X))*(np.sin(X*7)>-.2)*(r<23))    # midsummer, the two equal days, midwinter
for R,w,k in ((23.,.05,.4),(29.2,.07,.5),(30.,.07,.5),(33.,.16,.6)): P=np.maximum(P,k*line(r-R,w,px))
t=a/(2*np.pi)*365; e=((t%1)-.5)*2*np.pi*r/365; P=np.maximum(P,.5*line(e,.06,px)*sm(30.1,30.2,r)*sm(31.1,31.,r)); m=a/(2*np.pi)*12; e=((m%1)-.5)*2*np.pi*r/12; P=np.maximum(P,.6*line(e,.10,px)*sm(29.2,29.3,r)*sm(33.,32.9,r))
for i in range(10): b=np.deg2rad(-90+20*i); P=np.maximum(P,.38*seg(X,Y,(23*np.sin(b),23*np.cos(b)),(29.2*np.sin(b),29.2*np.cos(b)),.06,px)); P=np.maximum(P,.55*line(np.hypot(X-26*np.sin(b),Y-26*np.cos(b))-.62,.08,px))
wear=np.asarray(Image.fromarray((rng.random((64,64))*255).astype('u1')).resize((N,N),Image.BICUBIC),'f4')/255; P*=.55+.45*sm(.22,.5,wear)
for q in ST.values(): x,y=at(dt.date.fromisoformat(q['day']).timetuple().tm_yday); w=near(x,y,1.); d=np.hypot(X[w]-x,Y[w]-y); P[w]=np.maximum(P[w],np.maximum(np.clip((.30-d)/px+.5,0,1),.5*line(d-.55,.06,px)))
O[:N]=P

# ---- nine scenes, 1024 x 225 each (10 x 2.2 metres)
def scene(k):
    P=np.zeros((225,1024)); Y,X=np.mgrid[0:225,0:1024].astype(float); base=196; s=k/8; sx=140+744*s; sy=150-108*np.sin(np.pi*(.08+.84*s)); d=np.hypot(X-sx,Y-sy); th=np.arctan2(Y-sy,X-sx)
    P=np.maximum(P,.75*line(d-26,2.2,1)); P=np.maximum(P,.6*line(((th/(2*np.pi)*24)%1-.5)*2*np.pi*d/24,2.,1)*sm(31,32,d)*sm(41,40,d)); P=np.maximum(P,.5*line(d-15,1.6,1))
    P=np.maximum(P,.8*line(Y-base,2.4,1)); P=np.maximum(P,.55*line(Y-base-9,1.6,1)); P=np.maximum(P,.5*line(Y-14,1.6,1)); x=((X/16)%1-.5)*16; P=np.maximum(P,.5*np.clip(2.8-np.hypot(x,Y-base-4.6),0,1))
    F=lambda n,w,x,k=.95,y=base:put(P,fig(n,w),x,y,k)
    if k==0: F('reeds',520,730,.5); F('one',46,385)
    if k==1: F('two',250,700)
    if k==2: F('crane',760,560,.8,86); F('men',760,560,.6)
    if k==3: F('flock',420,250,.95,130); F('two',190,820)
    if k==4: F('one',58,350); F('one',58,700); F('birds',330,840,.9,120)
    if k==5:
        F('boat',300,330,.95,base-14)
        for q in (4,11): P=np.maximum(P,.5*line(Y-base+q-3.2*np.sin(X/21+q)-1.5*np.sin(X/9),1.6,1)*(np.sin(X/60+q)>-.5))
    if k==6: F('birds',420,330,.95,120); F('reeds',480,760,.5)
    if k==7: F('men',620,360,.6); F('one',46,870)
    if k==8: F('two',250,330); F('flock',330,640,.85,120)
    return P*(Y>=12)*sm(0,30,X)*sm(1024,994,X)
for k in range(9): i,j=2048+(k//2)*230,(k%2)*1024; O[i:i+225,j:j+1024]=scene(k)

# ---- ten seals, 409 x 409 each
def seal(name):
    n=409; Y,X=np.mgrid[0:n,0:n].astype(float); X-=n/2; Y=n/2-Y; r=np.hypot(X,Y); a=np.arctan2(Y,X); P=.8*np.maximum(line(r-190,3.4,1),line(r-166,2.,1)); P=np.maximum(P,.7*line(((a/(2*np.pi)*72)%1-.5)*2*np.pi*r/72,2.4,1)*sm(170,171,r)*sm(186,185,r)); I=np.zeros((n,n)); c=n/2
    if name=='mono':
        put(I,fig('two',318),c,c+96)
    if name=='red':
        for q in (-104,104): I=np.maximum(I,line(X-q,5,1)*(np.abs(Y)<84))
        for q in (-84,46,84): I=np.maximum(I,line(Y-q,5,1)*(np.abs(X)<106))
        I=np.maximum(I,np.clip(14.5-np.hypot(X+34,Y-22),0,1)); I=np.maximum(I,(np.abs(X+34)<17-.05*Y)*(Y<10)*(Y>-84)*1.)
    if name=='orange': put(I,fig('reeds',330),c,c+118); I=np.maximum(I,np.clip(46.5-np.hypot(X+30,Y-44),0,1))
    if name=='yellow': put(I,fig('crane',520,(.2,0,.85,1)),c,c-30); put(I,fig('men',520,(.3,0,.95,1)),c,c+92); I=np.maximum(I,(Y<-84)*(Y>-110)*.8)
    if name=='green':
        for j in range(20): b=2*np.pi*j/20; L=128+22*np.sin(b*3+1); I=np.maximum(I,seg(X,Y,(34*np.cos(b),34*np.sin(b)),(L*np.cos(b+.16),L*np.sin(b+.16)),9,1))
        I=np.maximum(I,line(r-22,6,1))
    if name=='cyan':
        for j,q in enumerate((30,52,78,108)): I=np.maximum(I,(1-.13*j)*line(np.maximum(np.abs(X)-q*.62,np.abs(Y)-q),6-j,1))
    if name=='blue': put(I,fig('birds',330,(.35,0,1,1)),c,c+90)
    if name=='pink':
        I=np.clip(50.5-np.hypot(X+54,Y),0,1)
        for q in (-84,-50,-17,17,50,84): I=np.maximum(I,seg(X,Y,(6,q*.42),(136,q),3.5,1))
    if name=='white':
        put(I,fig('boat',270),c,c+26)
        for q in (40,58,78,100): I=np.maximum(I,.8*line(Y+q-4*np.sin(X/20+q)-2*np.sin(X/8.3),3,1)*(np.sin(X/34+q)>-.4))
    if name=='black':
        for j in range(48): b=2*np.pi*j/48; L=92+38*(j%2); I=np.maximum(I,.8*seg(X,Y,(48*np.cos(b),48*np.sin(b)),(L*np.cos(b),L*np.sin(b)),3,1))
        q=np.maximum(np.abs(X),np.abs(Y)); I=np.maximum(I,(q<26)*1.); I=np.maximum(I,line(q-36,4,1))
    return np.maximum(P,.9*I*sm(161,158,r))
for i,nm in enumerate(ORDER): y0=2048+1152+(i//5)*409+4; O[y0:y0+409,(i%5)*409:(i%5)*409+409]=seal(nm)
# ---- the name of the exhibition, 1024 x 225, beside the inside of every door
from PIL import ImageDraw,ImageFont
_t=Image.new('L',(1024,225)); _d=ImageDraw.Draw(_t); _f=ImageFont.truetype('docs/font/fg.woff',112)
try: _f.set_variation_by_axes([600])
except OSError: pass
for _k,_s in enumerate(('Strangers in Front','of the Sun')): _d.text((1000,(98,204)[_k]),_s,fill=255,font=_f,anchor='rs')
O[2968:3193,1024:2048]=np.asarray(_t,'f4')/255
I=Image.fromarray((np.clip(O,0,1)*255+.5).astype('u1')).filter(ImageFilter.GaussianBlur(.6)); I.save('docs/data/lore.webp',quality=90,method=6); os.makedirs('test/shots',exist_ok=True); I.resize((1024,2048),Image.LANCZOS).save('test/shots/_lore.png')
D=[]
for q in ORDER: d=[dt.date.fromisoformat(ST[f'{q}{k}']['day']) for k in range(3)]; D.append((max(d)-min(d)).days)
json.dump(D,open('build/lore.json','w')); print(os.path.getsize('docs/data/lore.webp')//1000,'KB',D)
