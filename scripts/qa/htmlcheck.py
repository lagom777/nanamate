#!/usr/bin/env python3
# 글자만 고쳤는지 확인: python3 htmlcheck.py <html 파일...>   (저장소 HEAD 와 비교)
#  - 태그 줄(태그 이름·속성)이 HEAD 와 같아야 한다. 다르면 DIFF 로 알린다.
#  - 바뀐 인라인 <script> 는 node --check 로 문법을 본다.
import sys, re, subprocess, os, tempfile
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
SCR = re.compile(r'<script\b([^>]*)>(.*?)</script>', re.S | re.I)
def split(s):
    scripts = [m.group(2) for m in SCR.finditer(s) if 'src=' not in m.group(1)]
    body = SCR.sub(lambda m: '<script' + m.group(1) + '></script>', s)
    body = re.sub(r'<style\b[^>]*>.*?</style>', '<style></style>', body, flags=re.S | re.I)
    tags = re.findall(r'<[^>]+>', body)
    return tags, scripts
bad = 0
for f in sys.argv[1:]:
    p = os.path.abspath(f); rel = os.path.relpath(p, ROOT)
    try: old = subprocess.run(['git', '-C', ROOT, 'show', 'HEAD:' + rel], capture_output=True, check=True).stdout.decode('utf-8')
    except Exception as e: print('SKIP(no HEAD)', rel); continue
    new = open(p, encoding='utf-8').read()
    if old == new: print('same', rel); continue
    to, so = split(old); tn, sn = split(new)
    msg = []
    if to != tn:
        k = next((i for i, (a, b) in enumerate(zip(to, tn)) if a != b), min(len(to), len(tn)))
        msg.append('TAG DIFF at #%d: %r -> %r (count %d -> %d)' % (k, to[k][:80] if k < len(to) else None, tn[k][:80] if k < len(tn) else None, len(to), len(tn)))
    if len(so) != len(sn): msg.append('SCRIPT COUNT %d -> %d' % (len(so), len(sn)))
    for i, (a, b) in enumerate(zip(so, sn)):
        if a != b:
            with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t: t.write(b)
            r = subprocess.run(['node', '--check', t.name], capture_output=True); os.unlink(t.name)
            if r.returncode: msg.append('SCRIPT #%d SYNTAX ERROR: %s' % (i, r.stderr.decode()[-200:]))
    if msg: bad += 1; print('BAD ', rel, '\n     ' + '\n     '.join(msg))
    else: print('ok  ', rel)
print('문제 %d개' % bad); sys.exit(1 if bad else 0)
