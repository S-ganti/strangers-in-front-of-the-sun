"""Puts pictures side by side. python test/grid.py out columns name ..."""
import sys; from PIL import Image
o,c,*n=sys.argv[1:]; c=int(c); w=1920//c; h=w*9//16; s=Image.new('RGB',(1920,h*-(-len(n)//c)))
for i,a in enumerate(n): s.paste(Image.open(f'test/shots/{a}.jpg').convert('RGB').resize((w,h),Image.LANCZOS),(i%c*w,i//c*h))
s.save(f'test/shots/{o}.jpg',quality=90)
