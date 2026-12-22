# python test/sheet.py out name name ...   joins pictures two by two
import sys
from PIL import Image
fs=sys.argv[2:]; W,H=1000,562; s=Image.new('RGB',(W*2,H*((len(fs)+1)//2)))
for i,f in enumerate(fs): s.paste(Image.open(f'test/shots/{f}.jpg').resize((W,H),Image.LANCZOS),(i%2*W,i//2*H))
s.save(f'test/shots/{sys.argv[1]}.jpg',quality=88)
