"""학평 문항 그림 → ①~⑤ 자리(hot). ex2028.py 와 같은 방법(쪽 그림에서 문항 그림 찾기 + PDF 글자 자리)."""
import re, json, pymupdf, numpy as np, cv2
from PIL import Image
CIRC='①②③④⑤'; DPI=150; s=DPI/72
rows=[l.split('\t')[:2] for l in open('list.tsv').read().split('\n') if l and not l.startswith('2025-g1m03')]
HOT={'intsoc':{},'intsci':{}}; bad=[]
for k,src in rows:
    sub='intsoc' if src=='soc' else 'intsci'
    doc=pymupdf.open(f'src/{k}-{src}-q.pdf')
    pages=[np.frombuffer((px:=pg.get_pixmap(dpi=DPI,colorspace=pymupdf.csGRAY)).samples,np.uint8).reshape(px.height,px.width) for pg in doc]
    chars=[[(c['c'],[v*s for v in c['bbox']]) for b in pg.get_text('rawdict')['blocks'] for l in b.get('lines',[]) for sp in l['spans'] for c in sp['chars'] if c['c'] in CIRC] for pg in doc]
    hot={}
    for n in range(1,26):
        t=np.asarray(Image.open(f'out/{k}/{src}/q{n:02d}.webp').convert('L')); h,w=t.shape; best=None
        for pi,im in enumerate(pages):
            _,m,_,loc=cv2.minMaxLoc(cv2.matchTemplate(im,t,cv2.TM_CCOEFF_NORMED))
            if not best or m>best[0]: best=(m,pi,loc)
        m,pi,(x,y)=best
        if m<0.9: bad.append((k,sub,n,'match',round(m,3))); continue
        inside=[(c,bb) for c,bb in chars[pi] if x-2<=bb[0] and bb[2]<=x+w+2 and y-2<=bb[1] and bb[3]<=y+h+2]
        inside.sort(key=lambda r:(round(r[1][1]/6),r[1][0])); pick=None
        for st in range(len(inside)-4,-1,-1):
            if [c for c,_ in inside[st:st+5]]==list(CIRC): pick=inside[st:st+5]; break
        if pick: hot[str(n)]=[w,h,[[round(bb[0]-x-3),round(bb[1]-y-3),round(bb[2]-bb[0]+6),round(bb[3]-bb[1]+6)] for _,bb in pick]]
        else: bad.append((k,sub,n,'nohot',''.join(c for c,_ in inside)))
    HOT[sub][k]=hot; print(k,sub,len(hot))
json.dump(HOT,open('hot.json','w'),separators=(',',':'))
print('bad',bad)
