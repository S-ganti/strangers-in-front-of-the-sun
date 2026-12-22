"""The thirty photographs: full size, untouched colour, private camera data left out. Also a small copy for distance and a thumbnail. python build/photos.py <folder of originals> [id ...]"""
import glob,os,json,sys
from PIL import Image,ImageOps,ImageCms
from concurrent.futures import ThreadPoolExecutor
import io
ROOMS=dict(mono=['clean-3','bridge-5','20240608-_MG_3783'],red=['orange-2','orange-3','20240607-_MG_3484'],orange=['_MG_6856','_MG_1257','_MG_1745'],yellow=['_MG_1186','_MG_1195','_MG_1619'],green=['20240606-_MG_3451','mellow-1','_MG_1788'],
 cyan=['_MG_6452','_MG_6993','_MG_6444'],blue=['_MG_1793','_MG_1853','gokul-5'],pink=['_MG_8319','gokul-6','Impala-4'],white=['_MG_9389','_MG_7479','beachB&W-2'],black=['trueB&W-2','_MG_1492','raw-1'])
F={}
for f in glob.glob(sys.argv[1]+'/**/*.jpg',recursive=True):
    k=os.path.splitext(os.path.basename(f))[0]
    if k not in F or os.path.getsize(f)>os.path.getsize(F[k]): F[k]=f
MON='January February March April May June July August September October November December'.split()
def one(a):
    room,n,k=a; i=Image.open(F[k]); e=i.getexif(); t=e.get_ifd(0x8769).get(36867); icc=i.info.get('icc_profile'); i=ImageOps.exif_transpose(i).convert('RGB')
    if icc:
        p=ImageCms.ImageCmsProfile(io.BytesIO(icc)); name=ImageCms.getProfileDescription(p).strip()
        if 'sRGB' not in name: i=ImageCms.profileToProfile(i,p,ImageCms.createProfile('sRGB'),outputMode='RGB')
    else: name='none'
    id=f'{room}{n}'; i.save(f'docs/photo/{id}.jpg',quality=91,subsampling=0,optimize=True); s=i.copy(); s.thumbnail((1280,1280),Image.LANCZOS); s.save(f'docs/photo/{id}-far.jpg',quality=88,subsampling=0)
    return id,dict(w=i.width,h=i.height,src=k,when=f'{MON[int(t[5:7])-1]} {t[:4]}' if t else '',profile=name)
ONLY=sys.argv[2:]; D=json.load(open('build/photos.json')) if ONLY else {}
with ThreadPoolExecutor(6) as ex: D.update(ex.map(one,[(r,n,k) for r,L in ROOMS.items() for n,k in enumerate(L) if not ONLY or f'{r}{n}' in ONLY]))
json.dump(D,open('build/photos.json','w'),indent=1)
for k,v in D.items(): print(k,v)
