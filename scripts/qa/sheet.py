# 여러 화면을 한 장으로: python3 sheet.py out.png cols scale file...
import sys
from PIL import Image
out, cols, scale = sys.argv[1], int(sys.argv[2]), float(sys.argv[3]); files = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in files]
ims = [im.resize((int(im.width*scale), int(im.height*scale))) for im in ims]
w = max(i.width for i in ims); h = max(i.height for i in ims)
rows = (len(ims)+cols-1)//cols
sh = Image.new('RGB', (cols*(w+8), rows*(h+8)), '#d33')
for k, im in enumerate(ims): sh.paste(im, ((k%cols)*(w+8)+4, (k//cols)*(h+8)+4))
sh.save(out); print(out, sh.size)
