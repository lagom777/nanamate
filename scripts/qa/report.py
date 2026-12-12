# 점검 결과 묶어 보기: python3 report.py [crawl.jsonl] [--kind K] [--folder F] [--n N]
import json, sys, collections, re
f = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else __import__('os').path.join(__import__('os').environ.get('QA_OUT') or __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), '../../.qa-out'), 'crawl.jsonl')
def opt(k, d=None):
    return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
kind, folder, N = opt('--kind'), opt('--folder'), int(opt('--n', '12'))
rows = [json.loads(l) for l in open(f) if l.strip()]
if folder: rows = [r for r in rows if r['rel'].startswith(folder)]
print(len(rows), 'records;', len(set(r['rel'] for r in rows)), 'pages;', collections.Counter(r['vp'] for r in rows))
fold = lambda r: r['rel'].split('/')[0]
def norm(s):
    return re.sub(r'\d+', 'N', s)
KINDS = {
 'errs': lambda r: [norm(e)[:110] for e in r.get('errs', [])],
 'bad': lambda r: [re.sub(r'\?.*', '', b)[:110] for b in r.get('bad', [])],
 'dead': lambda r: r.get('dead', []),
 'deadA': lambda r: r.get('deadA', []),
 'badAnchors': lambda r: r.get('badAnchors', []),
 'over': lambda r: ['+%d' % r['over']] if r.get('over', 0) > 2 else [],
 'wide': lambda r: [norm(w)[:90] for w in r.get('wide', [])],
 'clipX': lambda r: [norm(c['el'])[:80] + (' (ellipsis)' if c['ell'] else '') for c in r.get('clipX', [])],
 'clipY': lambda r: [norm(c['el'])[:80] for c in r.get('clipY', [])],
 'overlap': lambda r: [norm(o['a'].split(':')[0])[:60] + ' × ' + norm(o['b'].split(':')[0])[:60] for o in r.get('overlap', [])],
 'arts': lambda r: [a['k'] for a in r.get('arts', [])],
 'empties': lambda r: [norm(e)[:90] for e in r.get('empties', [])],
 'dupIds': lambda r: r.get('dupIds', []),
 'badImgs': lambda r: r.get('badImgs', []),
 'small': lambda r: [norm(s)[:70] for s in r.get('smallEx', [])],
 'lowC': lambda r: [norm(s)[:80] for s in r.get('lowEx', [])],
 'loading': lambda r: ['loading text'] if r.get('loading') else [],
 'meta': lambda r: [m for m, bad in (('no title', not r.get('title')), ('no lang', not r.get('lang')), ('no viewport', not r.get('vpMeta', True)), ('h1=0', r.get('h1', 1) == 0), ('h1>1', r.get('h1', 1) > 1), ('tiny text', r.get('textLen', 999) < 200)) if bad],
 'imgTimeout': lambda r: ['img timeout'] if r.get('imgTimeout') else [],
}
if not kind:
    for k, fn in KINDS.items():
        hit = [r for r in rows if fn(r)]
        if not hit: continue
        pages = set(r['rel'] for r in hit)
        byvp = collections.Counter(r['vp'] for r in hit)
        print('\n== %s: %d pages %s; folders: %s' % (k, len(pages), dict(byvp), ', '.join('%s×%d' % (a.replace('about', ''), b) for a, b in collections.Counter(fold(r) for r in hit if r['vp'] == hit[0]['vp']).most_common(14))))
        c = collections.Counter(x for r in hit for x in set(fn(r)))
        for x, n in c.most_common(N): print('   %4d  %s' % (n, x))
else:
    fn = KINDS[kind]
    for r in rows:
        v = fn(r)
        if not v: continue
        raw = r.get(kind) if kind in r else v
        print(r['vp'], r['rel'], json.dumps(raw, ensure_ascii=False)[:int(opt('--w', '600'))])
