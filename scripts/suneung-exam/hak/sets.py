"""묶음 문항 [a～b]: 공통 자료(괄호 줄 ~ a번 시작)를 잘라 a·b 문항 그림 위에 붙이고 hot.json 의 자리를 내린다. hot.py 다음에 한 번만."""
import pymupdf, re, json, os, shutil
from PIL import Image, ImageChops
Z=150/72; GAP=12
SPL={'2025-g1m09':0.48,'2025-g1m10':0.488}
hot=json.load(open('hot.json'))
def trim(img):
    bb=ImageChops.difference(img,Image.new('L',img.size,255)).point(lambda p:255 if p>40 else 0).getbbox()
    return img.crop((max(0,bb[0]-8),max(0,bb[1]-8),min(img.width,bb[2]+8),min(img.height,bb[3]+8))) if bb else img
rows=[l.split('\t')[:2] for l in open('list.tsv').read().split('\n') if l and not l.startswith('2025-g1m03')]
for k,s in rows:
    doc=pymupdf.open(f'src/{k}-{s}-q.pdf'); sub='intsoc' if s=='soc' else 'intsci'; sp=SPL.get(k,0.5)
    for pi,pg in enumerate(doc):
        W=pg.rect.width; ws=pg.get_text('words')
        for i,w in enumerate(ws):
            m=re.match(r'\[\s*(\d{1,2})\s*[～~∼-]\s*(\d{1,2})\s*\]', ''.join(x[4] for x in ws[i:i+3]))
            if not (w[4].startswith('[') and m): continue
            a,b=int(m.group(1)),int(m.group(2)); col=0 if w[0]<W*sp else 1
            left,right=(0,W*sp) if col==0 else (W*sp,W)
            na=[x for x in ws if x[4]==f'{a}.' and left<=x[0]<right and x[1]>w[1]]
            assert na,(k,s,a,'item not below bracket in same column')
            clip=pymupdf.Rect(left+6,w[1]-4,right-6,na[0][1]-5)
            pix=pg.get_pixmap(matrix=pymupdf.Matrix(Z,Z),clip=clip,colorspace=pymupdf.csGRAY)
            top=trim(Image.frombytes('L',(pix.width,pix.height),pix.samples))
            for n in range(a,b+1):
                f=f'out/{k}/{s}/q{n:02d}.webp'; os.makedirs(f'orig/{k}/{s}',exist_ok=True)
                o=f'orig/{k}/{s}/q{n:02d}.webp'
                if not os.path.exists(o): shutil.copy(f,o)
                it=Image.open(o).convert('L'); Wn=max(top.width,it.width)
                new=Image.new('L',(Wn,top.height+GAP+it.height),255); new.paste(top,(0,0)); new.paste(it,(0,top.height+GAP))
                new.save(f,'WEBP',quality=70,method=6)
                h=hot[sub][k].get(str(n))
                if h: hot[sub][k][str(n)]=[Wn,new.height,[[x,y+top.height+GAP,ww,hh] for x,y,ww,hh in h[2]]]
            print(k,s,f'[{a}~{b}]',top.size)
json.dump(hot,open('hot.json','w'),separators=(',',':'))
