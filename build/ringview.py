"""A quick look at the carved strips under raking light. python build/ringview.py"""
import numpy as np,os
from PIL import Image
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); O=[]
for w in ('face','rim'):
    d=np.load(f'build/ring_{w}.npz'); n=d['n'].astype('f4'); ao=d['ao'].astype('f4'); nz=np.sqrt(np.clip(1-(n**2).sum(2),0,1)); l=np.array([-.62,.55,.56]); s=np.clip(n[:,:,0]*l[0]+n[:,:,1]*l[1]+nz*l[2],0,1); c=(.10*ao+.9*s*ao**.7)**(1/2.2); O.append(Image.fromarray((np.clip(c,0,1)*255).astype('u1')[::-1]).resize((1400,round(1400*c.shape[0]/c.shape[1]))))
s=Image.new('L',(1400,sum(o.size[1] for o in O)+10)); y=0
for o in O: s.paste(o,(0,y)); y+=o.size[1]+10
s.save('test/shots/_ring.jpg',quality=92); print(s.size)
