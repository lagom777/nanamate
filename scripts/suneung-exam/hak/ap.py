import pymupdf, re, json, sys
CIRC='①②③④⑤'
rows=[l.split('\t') for l in open('list.tsv').read().split('\n') if l and not l.startswith('2025-g1m03')]
out={}
for k,s,*_ in rows:
    toks=pymupdf.open(f'src/{k}-{s}-h.pdf')[0].get_text().split()
    i=next(j for j in range(len(toks)-3) if toks[j]=='1' and toks[j+1] in CIRC and toks[j+2]=='2' and toks[j+3] in CIRC)
    ans={}; j=i
    while j<len(toks)-1 and len(ans)<25:
        if re.fullmatch(r'\d{1,2}',toks[j]) and toks[j+1] in CIRC: ans[int(toks[j])]=CIRC.index(toks[j+1])+1; j+=2
        else: j+=1
    tx=json.load(open(f'out/{k}/{s}/text.json'))
    pts=[]
    for n in range(1,26):
        m=re.findall(r'\[\s*(\d(?:\.[05])?)\s*점',tx[str(n)]); pts.append(float(m[0]) if m else None)
    miss=[n for n in range(1,26) if n not in ans]
    a=[ans.get(n) for n in range(1,26)]
    # 표시 없는 문항은 2점
    p=[x if x is not None else 2.0 for x in pts]
    p=[int(x) if x==int(x) else x for x in p]
    out[f'{k}/{s}']={'a':a,'p':p}
    print(k,s,'ans',len(ans),'miss',miss,'unmarked',[n+1 for n,x in enumerate(pts) if x is None],'sum',sum(p), sorted(set(p)))
json.dump(out,open('ap.json','w'))
