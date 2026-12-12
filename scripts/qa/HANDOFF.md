# 사이트 점검 인수인계 (2026-12-12)

nanamate 학습 사이트(`public/learn/`, 약 720쪽)의 "전체 내용·디자인 점검" 가운데 **남은 부분**을 이어받는 사람을 위한 글이다.
사이트 주인의 요청은 한 줄이다: **"전체 내용 및 디자인 점검하고 고쳐"**. 독자는 수험생·일반 학습자다.

## 1. 끝난 것 (다시 하지 않는다)

- 전 쪽 자동 점검(PC·폰)과 그에서 나온 기능·디자인 수정: JS 오류, 폰 가로 넘침, 낮은 글자 대비, 목차 접힘, 3D 캔버스 넘침 등.
- 내용 점검
  - 수능 현행 6과목 전부: 국어(문학 작품·고전 시가 자료 포함), 수학, 영어, 한국사, 통합사회, 통합과학.
  - 심리학(`aboutPsy`) 1~20장과 전 범위 퀴즈 120문항.
  - 한의학(`aboutKoreanMedicine`) 1~9장.
- '지난 수능 복습'(물리학Ⅰ·화학Ⅰ·생명과학Ⅰ·지구과학Ⅰ·과탐Ⅱ·사회탐구·Archive)은 메뉴·검색·홈에서 내렸다. 파일은 남아 있고 주소로만 들어갈 수 있다. **점검 대상이 아니다.**

## 2. 남은 것 (이 순서를 권한다)

1. **한의학 10~17장 내용 점검.** 원본 `scripts/kmed/content/ch10.mjs` … `ch17.mjs`. 고친 뒤 `node scripts/kmed/build-kmed.mjs`, `node scripts/suneung/build-motion.mjs kmed`.
2. **수능 노트 용어 강조색 대비.** `dt` 와 `.nm-term`(`public/learn/shared/term-tips.css`, `study-style.css`)의 강조색이 흰 바탕에서 대비 약 3.2~3.7 이다. 4.5 이상이 되게 색만 조금 어둡게 한다. `node scripts/qa/contrast.cjs --only aboutSuneung --min 4.5` 로 전후를 본다.
3. **일반 과목 폴더 내용 점검**(분량이 가장 많다). HTML 이 곧 원본이다. 대상 폴더:
   aboutAI, aboutAnger, aboutAstrology, aboutAstronomy, aboutBackend, aboutBiology, aboutBizStats, aboutChemistry, aboutChinese, aboutDatabase, aboutDisgust, aboutEarthScience, aboutEconomics, aboutEnglish, aboutFear, aboutFengshui, aboutFinance, aboutFrontend, aboutHarness, aboutHistory, aboutIching, aboutIdeology, aboutInvesting, aboutJoy, aboutLEET, aboutLaw, aboutLove, aboutMarketing, aboutMath, aboutMusic, aboutMythology, aboutNeuroscience, aboutPhilosophy, aboutPhysics, aboutPolitics, aboutPrideHope, aboutReligion, aboutSadness, aboutSaju, aboutSecurity, aboutShameGuilt, aboutSociology, aboutStartup, aboutSurprise, aboutTEPS, aboutTOEFL, aboutTOEIC, aboutTarot, aboutWriting.
   (`aboutMyVocab` 은 단어장 앱이라 내용 점검 대상이 아니다.) 건강·법률·투자(Law, Finance, Investing)와 시험(LEET, TEPS, TOEFL, TOEIC)을 먼저 본다.
4. **작게 남은 디자인**: Backend·Frontend 일부 쪽의 대비 약 3.4, `aboutSecurity/chapters/09-*.html` 이 폰(390px)에서 3px 넘침.
5. **마무리**: 전 쪽 재점검(`crawl.cjs`, `phonew.cjs`, `contrast.cjs`) → 테스트 → 배포 → 빌드 확인 → 주인에게 무엇을 고쳤는지 보고.

## 3. 도구 준비 (`scripts/qa/`)

산출물은 저장소의 `.qa-out/` 에 쌓인다(git 에 안 올라간다. `QA_OUT` 환경 변수로 바꿀 수 있다).

```bash
mkdir -p .qa-out/cdn && (cd .qa-out/cdn && npm init -y >/dev/null && npm install three@0.128.0 katex@0.16.11 mathjax@3)
```

```bash
(cd public/learn && python3 -m http.server 8765 --bind 127.0.0.1 >/dev/null 2>&1 &)
```

브라우저 도구는 Playwright(Chromium)가 있어야 한다. 사이트가 CDN 에서 받는 three.js·KaTeX·MathJax 는 위 npm 사본으로 대신 준다(외부 망이 막힌 곳에서도 돈다).

| 도구 | 하는 일 |
|---|---|
| `python3 scripts/qa/dump.py [폴더…]` | 쪽마다 본문·퀴즈 자료를 글 파일로 뽑는다 → `.qa-out/text/<폴더>/<쪽>.txt` (점검자가 읽는 사본) |
| `python3 scripts/qa/htmlcheck.py <html…>` | HTML 을 고친 뒤, HEAD 와 견주어 **글자만** 바뀌었는지와 인라인 스크립트 문법을 본다. 마지막 줄이 `문제 0개` 여야 한다 |
| `node scripts/qa/crawl.cjs [--only 문자열] [--vp pc,phone] [--out 파일]` | JS 오류·실패 요청·깨진 링크·넘침·겹침 점검. `--only` 는 정규식이 아니라 부분 문자열이다 |
| `python3 scripts/qa/report.py [파일.jsonl]` | crawl 결과를 종류별로 묶어 보여 준다 |
| `node scripts/qa/phonew.cjs` | 폰에서 화면보다 넓어지는 쪽 찾기(crawl 은 이걸 못 잡는다) → `.qa-out/phonew.json` |
| `node scripts/qa/contrast.cjs [--only 문자열] [--min 4.0]` | 글자 대비 점검 |
| `node scripts/qa/shots.cjs <쪽> [--vp pc|phone]`, `sheet.py` | 화면 찍기, 여러 장을 한 장으로 모으기 |

crawl 의 알려진 거짓 경보: `map.html` 의 앵커, `#q-N` 앵커, 애니메이션(motion) 쪽의 글자 겹침, 작은 글씨(목차·라벨).

## 4. 내용 점검하는 법

- 점검자에게 줄 안내문이 준비돼 있다: `scripts/qa/BRIEF-CONTENT.md`(공통), `scripts/qa/BRIEF-GENERAL.md`(일반 과목 폴더 추가 안내). 그대로 읽히고, 맡을 폴더·원본 파일·검증 명령만 덧붙인다.
- 먼저 `dump.py` 로 글 파일을 뽑고, 점검자는 글 파일을 **전부** 읽은 뒤 원본에서 고친다.
- 원칙: **확신 있는 오류만, 최소한으로** 고친다. 문체·구성·분량은 건드리지 않는다. 불확실하면 고치지 않고 보고한다. 멀쩡한 글을 틀리게 바꾸는 것이 가장 나쁜 결과다.
- 하위 에이전트를 쓸 때는 한 번에 3개 이하로 돌리고, 한 묶음이 끝날 때마다 커밋한다. 생성기(`build-kmed.mjs`, `build-psy.mjs`, `build-motion.mjs`, `generate-suneung-subjects.mjs`)는 에이전트가 아니라 조율하는 쪽이 한 번에 돌린다.
- 지금까지 장당 고친 곳은 0~3곳 수준이었다. 억지로 찾지 않는다.

## 5. 테스트와 배포

```bash
npm test
```

```bash
node --test $(find public/learn worker -name '*.test.mjs' -not -path '*/node_modules/*')
```

```bash
node --test scripts/suneung/*.test.mjs
```

- 마지막 것은 애니메이션 쪽이 장면 원본과 같은지도 본다. 장면 파일(`scripts/psy/psy-scenes-*.js` 등)을 고쳤으면 `build-motion.mjs` 를 다시 돌려야 통과한다.
- 사이트는 `main` 에 올라가면 Cloudflare Workers 가 자동으로 빌드·배포한다. 주인은 지금까지 "고친 것은 바로 배포"를 원했다. 다만 `main` 에 올리기 전에 이번 세션에서도 그렇게 해도 되는지 주인에게 한 번 확인한다.
- 강제 푸시는 하지 않는다. 풀 리퀘스트는 주인이 요청할 때만 만든다.
- 배포 뒤 확인: `https://api.github.com/repos/lagom777/nanamate/commits/<sha>/check-runs` 에서 `Workers Builds: nanamate` 가 `completed:success` 인지 본다.
- 커밋 메시지·코드·외부 요청에 주인의 이름·이메일 같은 개인 정보를 넣지 않는다.
