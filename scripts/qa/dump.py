# 본문 글 뽑기(브라우저 없이): python3 dump.py [폴더 …]  → .qa-out/text/<경로>.txt (QA_OUT 으로 바꿀 수 있음)
#  - 숨긴 보기(요약/상세, 접힌 절)도 모두 포함. 제목은 '#', 표 칸은 ' | ', 목록은 '- ', 그림은 [그림: alt].
#  - 쪽 안 스크립트의 자료(퀴즈·짝맞추기 등 window.X = {...} / const X = [...])는 끝에 [스크립트 자료]로 붙인다.
import os, re, sys, html
from html.parser import HTMLParser
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '../../public/learn'))
OUT = os.path.join(os.environ.get('QA_OUT') or os.path.normpath(os.path.join(HERE, '../../.qa-out')), 'text')
BLOCK = {'p', 'div', 'section', 'article', 'main', 'header', 'footer', 'aside', 'nav', 'ul', 'ol', 'table', 'thead', 'tbody', 'tr', 'details', 'summary', 'figure', 'figcaption', 'blockquote', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'br', 'hr', 'dl', 'dt', 'dd', 'form', 'button', 'label', 'option', 'caption'}
class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.out = []; self.skip = 0; self.scripts = []; self.cur = None; self.title = ''; self.in_title = False; self.svg = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style', 'noscript', 'template'):
            self.skip += 1
            if tag == 'script' and not a.get('src'): self.cur = []
            return
        if self.skip: return
        if tag == 'title': self.in_title = True; return
        if tag == 'svg': self.svg += 1
        if tag in BLOCK: self.out.append('\n')
        if re.fullmatch(r'h[1-6]', tag): self.out.append('#' * int(tag[1]) + ' ')
        elif tag == 'li': self.out.append('- ')
        elif tag in ('td', 'th'): self.out.append(' | ')
        elif tag == 'img' and (a.get('alt') or '').strip(): self.out.append(' [그림: %s] ' % a['alt'].strip())
        elif tag == 'summary': self.out.append('▸ ')
        elif tag == 'a' and a.get('href') and not self.svg:
            self._href = a['href']
        for k in ('title', 'aria-label', 'placeholder', 'data-tip', 'data-l'):
            pass
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'noscript', 'template'):
            self.skip = max(0, self.skip - 1)
            if tag == 'script' and self.cur is not None: self.scripts.append(''.join(self.cur)); self.cur = None
            return
        if self.skip: return
        if tag == 'title': self.in_title = False; return
        if tag == 'svg': self.svg = max(0, self.svg - 1)
        if tag in BLOCK: self.out.append('\n')
        if tag == 'text' and self.svg: self.out.append(' ⟂ ')
    def handle_data(self, d):
        if self.cur is not None: self.cur.append(d); return
        if self.skip: return
        if self.in_title: self.title += d; return
        self.out.append(d)
def data_of(js):
    res = []
    for m in re.finditer(r'(?:window\.|const\s+|var\s+|let\s+)([A-Za-z_][\w.]*)\s*=\s*([\[{])', js):
        name = m.group(1)
        if not re.search(r'QUIZ|GAME|DATA|QUESTIONS|PAIRS|CARDS|ITEMS|WORDS|DAILY|SCENES|TERMS|LIST', name, re.I): continue
        i = m.end() - 1; depth = 0; j = i; instr = None; esc = False
        while j < len(js):
            c = js[j]
            if instr:
                if esc: esc = False
                elif c == '\\': esc = True
                elif c == instr: instr = None
            elif c in '"\'`': instr = c
            elif c in '[{': depth += 1
            elif c in ']}':
                depth -= 1
                if depth == 0: break
            j += 1
        res.append(name + ' = ' + js[i:j + 1])
    return res
def dump(rel):
    s = open(os.path.join(ROOT, rel), encoding='utf-8', errors='replace').read()
    p = P(); p.feed(s)
    t = ''.join(p.out)
    t = re.sub(r'[ \t\r\f\v]+', ' ', t); t = re.sub(r' *\n *', '\n', t); t = re.sub(r'\n{3,}', '\n\n', t).strip()
    t = re.sub(r'\n \| ', '\n| ', t)
    out = '제목: ' + p.title.strip() + '\n파일: ' + rel + '\n\n' + t
    ds = [d for sc in p.scripts for d in data_of(sc)]
    if ds: out += '\n\n[스크립트 자료]\n' + '\n\n'.join(ds)
    f = os.path.join(OUT, rel[:-5] + '.txt'); os.makedirs(os.path.dirname(f), exist_ok=True)
    open(f, 'w').write(out + '\n')
    return len(out)
if __name__ == '__main__':
    want = sys.argv[1:]
    tot = {}
    for d, _, fs in os.walk(ROOT):
        for fn in fs:
            if not fn.endswith('.html'): continue
            rel = os.path.relpath(os.path.join(d, fn), ROOT)
            if want and not any(rel == w or rel.startswith(w.rstrip('/') + '/') for w in want): continue
            n = dump(rel); top = rel.split('/')[0]; tot[top] = tot.get(top, 0) + n
    for k in sorted(tot): print('%-28s %8d' % (k, tot[k]))
    print('total', sum(tot.values()))
