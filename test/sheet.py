import sys
from PIL import Image
n=sys.argv[2:];c=int(sys.argv[1]);w=1700//c;I=[Image.open(f'test/shots/{x}.jpg') for x in n];h=int(w*I[0].height/I[0].width);S=Image.new('RGB',(w*c+4*(c-1),(h+4)*-(-len(n)//c)),(128,0,128))
for k,i in enumerate(I): S.paste(i.resize((w,h),Image.LANCZOS),((w+4)*(k%c),(h+4)*(k//c)))
S.save('test/shots/_s.jpg',quality=90)
