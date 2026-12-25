import sys;from PIL import Image,ImageDraw
d,o,cols,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);import os
f=sorted(os.listdir(d));h=w*16//9;c=Image.new('RGB',(cols*w,-(-len(f)//cols)*h))
for i,n in enumerate(f):
    im=Image.open(d+'/'+n).resize((w,h));ImageDraw.Draw(im).text((6,4),n[:-4],fill='white');c.paste(im,(i%cols*w,i//cols*h))
c.save(o,quality=88)
