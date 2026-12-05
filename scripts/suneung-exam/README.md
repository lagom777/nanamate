# 수능 기출 문항 이미지 파이프라인

`public/learn/suneung-exam/`(문항 webp, `exams.json`)를 만든 과정. 작업 디렉터리에서 실행한다.

```bash
python3 -m venv venv && ./venv/bin/pip install pymupdf pillow
python3 fetch_boards.py      # KICE 기출 게시판 → boards.json (파일 ID)
python3 batch.py             # PDF 다운로드·압축 해제 → 문항별 webp + 정답표 → out/
python3 fix2025.py           # 2025학년도 수능 정답표는 글자가 그림이라 손으로 옮긴 값을 덮어쓴다
python3 finalize.py          # 파트 자동 분류 + public/learn/suneung-exam 으로 복사
```

- `crop.py`: 좌/우 2단 시험지에서 `N.` 로 시작하는 위치를 찾아 문항별로 자르고, 쪽번호 상자·"확인 사항"을 제외한다. 정답표는 `pdftotext`가 아니라 PyMuPDF 텍스트로 읽는다.
- `tag.py`: 문항 본문 키워드로 파트(p1~p7, b1~b8)를 자동 분류. 애매한 문항은 `finalize.py`의 `OV`에서 손으로 고친다.
- 모든 회차는 배점 합 50점, 정답 20개로 검증한다.
- 문제지 저작권은 한국교육과정평가원에 있다. 이미지 아래에 출처를 표기한다.

**문항 아래 그림 선지가 잘리던 버그(2026-11 수정)**: `crop.py` 가 문항 끝을 글자와 벡터 도형으로만 정해, 선지를 그림(래스터)으로 넣은 문항은
마지막 선지 그림의 아래가 잘렸다(2022~2027학년도 과탐 19문항, 예: 2027-09 물리Ⅰ 10번 ⑤). 이제 그림 블록도 몸체로 센다. 이미 R2 에 올라간
19문항은 다시 자른 그림을 `public/learn/suneung-exam/fix/<회차>/<과목>/qNN.webp` 에 두고 풀어보기(`practice.js` 의 `IMG_FIX`)가 그쪽을 쓴다.
`hot/<과목>.json` 의 그림 높이도 맞췄다. R2 에 새 그림을 올리면 `IMG_FIX` 와 `fix/` 는 지워도 된다.

## 과학탐구 나머지 6과목 · 2022학년도 6월
`batch.py`는 인자로 과목(`chem1,earth1,phys2,chem2,bio2,earth2`)과 매니페스트 경로를 받고, 환경변수 `ONLY=2022-jun` 으로 한 회차만 돌린다. 새 과목은 `CROP_DPI=150 CROP_Q=62`(물Ⅰ·생Ⅰ은 180/75).
2025학년도 수능 정답표는 그림이라 `fixmore.py`에 손으로 옮겨 두었다(배점합 50 검증). `finalize2.py`가 화Ⅰ·지Ⅰ은 `tag2.py` 키워드 분류로 파트(k1~k9, e1~e6)를 붙이고, Ⅱ 4과목은 정답·배점만 넣는다. `add_2022jun.py`는 2022학년도 6월 회차를 뒤늦게 추가한 스크립트다.

## 국어·수학·영어 (`kse_*`)
```bash
python3 kse_dl.py        # KICE 게시판(boards_kse.json)에서 문제지·정답표·듣기 대본 PDF → kse2/<회차>/<과목>/
python3 kse_answers.py   # 정답표 PDF 표 파싱 (2025학년도 수능만 그림이라 손으로 kse_answers.json 에 추가, 배점합 100 검증)
python3 kse_crop.py <회차> <수학|국어|영어>   # CROP_DPI=140
python3 kse_script.py    # 영어 듣기 대본 → meta.json 의 script
python3 finalize2.py     # exams.json 병합 + public/learn/suneung-exam 복사
```
- **수학**: 홀수형 공통 22 + 미적분 8(= 30문항)을 문항별로 크롭(`q01~q30.webp`), 단답형은 `numeric` 목록으로 표시. 단원 태그(a1~c3)는 Grok(문항 이미지 직접 보고 분류) 결과를 우선하고 키워드 규칙(`tag2.py`)이 보조.
- **국어·영어**: 문항 단위로 자르면 지문이 쪼개지므로 시험지를 좌/우 **단 조각**(`c00.webp`…, 16단계 회색 무손실 webp)으로 자르고, 문항 번호가 왼쪽 여백에 나타나는 위치를 앵커(`meta.json`)로 저장한다. 국어는 `c`(공통) / `a`(화법과 작문) / `b`(언어와 매체) 구역으로 나눈다.
- 해설: `merge_explain.py` 는 Grok이 쓴 해설 중 **공식 정답과 답이 일치하고 HTML 검증을 통과한 것만** `explain/` 에 합친다.

## 영어 듣기 음성 (`eng_audio.py`)
`kse_dl.py`·`old_dl.py` 는 음원 zip 을 건너뛰므로 따로 받는다. 작업 디렉터리에서:
```bash
python3 eng_audio.py --check   # 트랙이 나뉜 회차로 '무음으로 문항 찾기' 규칙 확인(28회 모두 트랙 경계와 2초 안)
python3 eng_audio.py           # → r2/<회차>/english/listen-<md5 8자>.mp3 (모노 64kbps CBR) + meta.json 의 audio {file, dur, q}
cd r2 && for f in */english/listen-*.mp3; do ROOT=$PWD WR="npx --yes wrangler" ../r2up.sh $f; done
```
- 음원 zip 은 안내멘트·문제 01~15·문제 16~17 트랙(폴더·zip 안 zip·macOS `._` 파일이 섞인 회차도 있다)이라 이어 붙이고 트랙 경계를 `q`(문항 시작 초, 16 = 16~17번)로 쓴다. 2018학년도 수능만 한 파일이라 답 쓰는 무음(9초 넘게) 끝을 문항 시작으로 잡는다.
- 파일 이름에 내용 해시를 붙여 R2 의 1년 immutable 캐시와 충돌하지 않게 했다. 플레이어는 `preload=none` 이라 누를 때만 받는다(R2 는 Range 지원).

## 국어·영어 시험지 위 ①~⑤ 누르기 (`choices.py`)
문제지 PDF 의 ①~⑤ 글자 자리를 단 이미지 픽셀로 바꿔 `meta.json` 의 `choices = {구역: {번호: [[단, x, y, w, h] ×5]}}` 에 넣는다(플레이어가 그 자리에 투명 단추를 얹는다). 작업 디렉터리에서 `python3 choices.py [회차 …]`(venv 에 pymupdf·pillow, CROP_DPI 140).
- 글자 자리는 `rawdict` 로 한 글자씩 읽는다 — `page.search_for('①')` 는 국어 PDF 에서 한 줄 아래 자리를 돌려주는 일이 있다.
- 문항 앵커부터 다음 앵커 전까지 읽는 순서로 처음 ①→⑤ 가 다 나오는 줄을 고른다. 그림 속 번호(영어 4·6번 그림 문항, 국어 일부 표·메모)는 글자가 아니라 빠진다(약 2%).
- **단이 잘리던 버그(2026-11-04 수정)**: 예전 `footer_top` 이 쪽 아래 12% 안의 밑줄까지 쪽 번호 상자로 보고 그 높이에서 잘라, 국·영 58회 중 200여 단에서 마지막 줄(선지 ⑤·지문 끝 줄)이 빠졌다. 상자는 '가운데 아래의 높이 있는 작은 네모'로 고쳤고(kse_crop.py·old_crop.py 도), `choices.py` 가 더 길어진 단을 `r2/<회차>/<과목>/<이름>.<md5 6자>.webp` 로 다시 만들어 meta 를 바꾼다 → `cd r2 && for f in */*/*.webp; do ROOT=$PWD WR="npx --yes wrangler" ../r2up.sh $f; done`. 위쪽은 예전 그림과 픽셀까지 같아서 앵커·펜 표시(키는 점 앞 이름)는 그대로다.

## 문항 그림(수학·과탐 8과목·한국사) 위 ①~⑤ (`choices_items.py`)
`python3 choices_items.py [과목 …]` → `public/learn/suneung-exam/hot/<과목>.json = {회차: {번호: [그림 폭, 높이, [[x,y,w,h]×5]]}}`(풀어보기가 과목 페이지에서만 불러온다). crop.py·kse_crop.py·old_crop.py 의 crop_one(가장자리 trim 포함)을 다시 계산하고, R2 그림 크기(webp 머리 64바이트)와 맞는 DPI(수학 140·과탐Ⅰ 물·생 180·나머지 150·한국사 160)를 찾는다. 수학 구 교육과정은 이름·첫 쪽에 '가형'인 홀수형. 약 5,860문항 중 2017 9월 한국사(글자 층에 ①~⑤ 없음) 등 몇십 개만 빠진다.

## 2018~2021학년도(구 교육과정) · R2 업로드
`old_dl.py`(다운로드·분류) → `old_ans.py`(정답표, 수학은 가형 홀수형) → `old_crop.py`(국어=통합 45문항 단일 구역, 수학=가형 30문항) → `old_script.py` → `finalize_old.py`(과탐은 `BOARDS=boards_all.json YMIN=2018 YMAX=2021 python batch.py …` 결과 `manifest_old_all.json` 사용). 2018 9월 지구과학Ⅰ 17번은 복수정답(①,⑤)이라 `finalize_old.py`에서 배열로 넣는다.
**주의 — 2018~2020학년도 수능 과탐 정답표**는 8과목이 한 PDF(`single.pdf`)에 들어 있어, `batch.py`가 과목마다 같은 파일을 넘기면 `crop.py`가 맨 앞 물리Ⅰ 표를 읽는다. 이 때문에 생명과학Ⅰ·지구과학Ⅰ·물리Ⅱ·생명과학Ⅱ·지구과학Ⅱ에 물리Ⅰ 정답·배점이 들어가 있었고, 공식 정답표의 `( 과목 ) 과목` 구획을 과목별로 다시 읽어 `exams.json`을 바로잡았다(`public/learn/suneung-exam/keys.test.mjs`가 같은 회차에서 두 과목의 정답이 같으면 실패한다).
문항·시험지 이미지는 저장소에 두지 않는다. `r2up.sh <경로>`(wrangler `r2 object put`)로 Cloudflare R2 버킷 `nanamate-suneung`에 올리고, 플레이어의 `imgBase`(`scripts/suneung/lib.mjs` `IMG_BASE`)가 그 공개 주소를 가리킨다. 병렬은 3 이하로(429 제한), 올린 뒤 HTTP 200을 확인하고 로컬 webp를 지운다.

## 한국사 (2017학년도~, `hist_*`)
한국사는 2017학년도 수능부터 필수·절대평가(20문항 50점 30분)라 그 해부터 모은다(수능 11회 + 6·9월 모의평가 22회 = 33회, 2027학년도 수능까지).
```bash
python3 hist_boards.py            # 게시판에서 한국사 행 → boards_hist.json
./venv/bin/python hist_batch.py   # PDF → out/<회차>/hist/q01~q20.webp + manifest_hist.json (CROP_DPI=160 CROP_Q=70)
python3 hist_fix.py               # 2025 수능 정답표(그림)·2017 수능 14번 복수정답 보정, 배점합 50 검증
```
그다음 manifest 의 `answers/points` 를 `exams.json` 각 회차의 `hist: {a, p}` 로 넣고(없는 2017 회차는 새로 만든다, 기존 과목 데이터는 건드리지 않는다) webp 를 R2 `nanamate-suneung/<회차>/hist/` 로 올린다. 파트 태그(`t`)는 아직 없어 풀어보기는 회차 단위만 된다.

## 세부 유형 (`u`) — 물리학Ⅰ·생명과학Ⅰ
`exams.json` 의 과목 칸에 파트 태그 `t`(예: `p3`) 말고 **세부 유형** `u`(예: `p3a` 특수 상대성, `p3b` 핵반응)를 문항마다 둔다. 풀어보기에서 「🔁 이 유형 더 풀기」·유형 칩·세트 고르기가 이것으로 문항을 모은다.
- id 는 `파트 id + 글자`이고 이름은 과목 명세(`scripts/suneung/physics1.mjs`·`bio1.mjs` 각 장의 `topics`)에 있다. `t` 는 늘 `u` 의 앞 두 글자와 같아야 한다(`public/learn/suneung-exam/topics.test.mjs`).
- `x` = 옛 교육과정(2020학년도까지)에만 있던 내용. 파트·유형 모아 풀기와 「비슷한 문제」에서 빠지고, 문항 칸에 ‘지금 범위 밖’이 붙는다. `x` 가 든 회차는 노트의 출제 통계(`partStats`)에서도 뺀다.
- 붙인 방법: 해설이 있는 회차는 해설 주제어로 1차 분류한 뒤 애매한 문항을 직접 정했고, 해설이 없는 회차는 문항 그림을 보고 붙였다. 새 회차를 넣으면 `u` 도 함께 넣는다(없으면 그 과목 테스트가 실패).

## 사회탐구 9과목 · 수학 확률과 통계·기하 (2022학년도~)
작업 디렉터리에 게시판 행(`rows.json`)으로 받은 `dl/<회차>/<사회탐구|수학>/` 가 있다고 보고:
```bash
python3 soc_batch.py crop.py     # 사탐 9과목 × 회차 → soc/<회차>/<과목>/q01~q20.webp + meta.json (150/62, 배점합 50·정답 20 검증)
python3 soc_sets.py              # 묶음 문항([14～15] 다음 자료를 보고…) 자료를 앞 문항에서 떼어 두 문항 위에 붙임 → sets/ + sets.json
python3 math_ans.py              # 수학 정답표 → kse_answers.json (공통 c · 확통 g · 미적분 m · 기하 h, 미적분은 exams.json 과 대조)
MATH_ELEC='확률과 통계' python3 kse_crop.py <회차> 수학 mprob   # 23~30번을 그 선택과목으로(기하도 같게)
TOL=1 LOCAL_R2=$PWD/r2 python3 choices_items.py mathprob mathgeo lifeeth …   # hot/
python3 hot_fix.py sets.json     # 묶음 문항 자리 옮기기 + fix/ 그림 크기 맞추기 + 모든 자리가 그림 안인지 확인
python3 ebsi_cuts.py 사회 <회차 …> > soc_cuts.json   # EBSi 역대 등급컷(원점수 1~8등급) → cuts.json
```
- 과목 키 `lifeeth ethth kgeo wgeo eahist whist econ pol soc`(`exams.json` 에는 `a/p`만), 페이지는 `scripts/suneung/social.mjs`(aboutSuneungSocial, 과탐Ⅱ처럼 노트 없이 풀어보기만).
- 확통·기하 키 `mathprob`·`mathgeo`(30문항). **공통 1~22번 그림은 math 폴더 것을 같이 쓴다**(practice.js `imgSub`, fix/ 도 math 것) — R2 에는 23~30번만 올린다(2027학년도 수능만 30장 다 있다). 페이지는 수학 폴더의 `practice-prob.html`·`practice-geo.html`(math.mjs `spec.extra`). 가채점 예상컷은 `cuts.json` est 의 `prob`·`geo`(출처에 값이 있는 시험만).
- `MATH_ELEC` 를 주면 `kse_crop.py` 가 **글 아래에 놓인 그림(래스터)도 문항 몸체**로 센다. 안 주면(예전 미적분 방식) 그림이 잘린다 — 2027학년도 수능 공통 14번·확통 28·30번·기하 30번이 그래서 `fix/` 에 있다. 새 회차 수학은 `MATH_ELEC=미적분` 으로 자르고 `TOL=1` 로 hot 을 만든다.
- 1쪽 오른쪽 과목 탭이 같이 잘린 문항은 폭이 튀니(3~5번 중 하나, 765px) 탭을 잘라 올린다(2027학년도 수능만 이미 올린 뒤라 `fix/` + `IMG_FIX`).
- 2025학년도 수능 정답표는 그림이라 수학은 눈으로 옮겼고, 사탐 9장은 2024학년도 수능 정답표(글자) 칸 위치·글자 틀과 맞춰 읽었다(같은 방법으로 2026학년도 수능 9장을 읽어 원본과 같은 것을 확인).

## 2028학년도 수능 예시문항 — 통합사회·통합과학 (`ex2028.py`)
2028학년도 수능부터 탐구는 통합사회·통합과학 공통 응시(과목당 25문항·40분, 1.5·2·2.5점)다. 평가원이 2025-04-15 에 낸 예시문항 문제지·정답표는 기출 게시판이 아니라 `boardID=1500237`(2028 예시문항)에 있다.
`crop.py`(150dpi)로 문항을 자르고 `ex2028.py`가 정답·배점(소수), ①~⑤ 자리, 그림 복사를 한다. 회차 키는 `2028-ex`(kind `ex`) — 플레이어·`worker/attempts.js`의 회차 형식에 `ex`를 넣었다.
그림은 R2 에 올리지 않고 `fix/2028-ex/<intsoc|intsci>/` 에 두고 `IMG_FIX`에 1~25번을 모두 적었다(R2 에 올리면 지워도 된다). 과목 폴더는 `scripts/suneung/integrated.mjs` → `aboutSuneungIntegrated/`.

### 2028 예시문항 — 국어·수학 (2026-11-23)
같은 게시판(`boardID=1500237`)의 국어·수학 문제지·정답표도 `2028-ex` 에 넣었다(영어·한국사는 형식이 그대로라 예시문항이 없다).
- 수학: 선택과목 쪽 머리가 없으면 `kse_crop.py` 가 1~30번을 한 벌로 자른다(`do_math_single`, `MATH_ELEC=미적분` 을 줘서 글 아래 그림도 포함). 5지선다 21 + 단답형 9(22~30번). 예시문항 문제지는 쪽 머리 가로줄이 문항 바로 위에 있어 단 첫 문항 그림 위에 줄이 딸려 온다 → 줄을 잘라 내고, 1번은 지수 분수가 잘려 위를 넓혀 다시 잘랐다. 그래서 ①~⑤ 자리는 `choices_items.py` 대신 `hot_match.py`(그림을 쪽 그림에서 직접 찾음, Pillow 만)로 냈다. 그림은 R2 `2028-ex/math/`.
- 국어: 45문항 한 구역이라 `kse_crop.py … 영어` 방식(단 조각 + 앵커)으로 자르고 파일 이름만 `cNN.webp` 로 바꿨다. `choices.py` 는 2028학년도부터를 한 구역으로 본다. 단 그림은 R2 `2028-ex/korean/`.
- 과목 첫 화면의 2028 안내 상자는 `lib.mjs` `BANNER_2028`(spec.banner), 첫 화면(허브)은 `hub_cards.py` 가 ‘2028 체제 과목’과 ‘지난 선택과목’ 두 묶음으로 쓴다.

## 지금 수능 기준으로 정리 (2026-11-23)
사이트는 선택과목이 없는 지금 수능(국어·수학·영어·한국사·통합사회·통합과학)만 메뉴에 둔다.
- **수학은 한 벌**: `exams.json` 의 `math` 는 2022~2027학년도 시험에서 공통 1~22번 + **확률과 통계 23~30번**(예전 `mathprob`)이고, 2021학년도까지(가형)와 `mathprob`·`mathgeo` 키는 지웠다. 23~30번의 R2 그림은 그대로 `…/mathprob/` 폴더에 있어 `practice.js` `r2Sub` 가 그쪽을 가리킨다(2028학년도부터는 `math` 폴더). 단원 태그 `t` 는 1~22번만 있고 23~30번은 `null`. 미적분 23~30번의 해설·근거(`explain/*-math*.json`)는 지웠다. 예상컷은 `cuts.json` est 의 `prob`.
- 수학 노트는 대수·미적분Ⅰ 6파트(옛 미적분 `content/math-3.mjs` 는 `math.mjs` 가 걸러 낸다), 모션 노트 11장면.
- 물리학Ⅰ·화학Ⅰ·생명과학Ⅰ·지구과학Ⅰ·과탐Ⅱ·사회탐구 폴더는 첫 화면·과목 이동 줄(`NAV_SUBS`)·검색·오답 목록에서 내렸다. 폴더와 `exams.json` 자료는 남아 있어 주소로는 열린다(`nav.test.mjs` 의 `ARCHIVED`).


## 교육청 학력평가 고1·고2 — 통합사회·통합과학 (2026-12-05, `hak/`)
2028 체제 통합 과목은 평가원 실제 시험이 2027년 6월 모의평가부터라, 같은 과목인 고1·고2 학평(2025 고1 6·9·10월, 2026 고1·고2 3·6·9·10월, 11회 × 2과목)을 넣었다. 2025 고1 3월은 ‘사회·과학’ 20문항(중학 범위)이라 뺐다.
- **주인 전용**: 문제지·해설에 ‘무단 전재 및 재배포 금지’가 있어 공개 R2·exams.json 에 넣지 않는다. 회차 목록+정답·배점·파트+①~⑤ 자리는 비공개 R2 `nanamate-ebs/hak/exams.json`(`{exams, hot:{intsoc,intsci}}`), 그림은 `hak/<회차>/<과목>/qNN.webp` — 워커 `/api/ebs/` 가 주인에게만 준다(`worker/ebs.js` HAK). `practice.js` 가 통합 과목에서 이것을 받아 EXAMS 에 붙이고(남에게는 401이라 조용히 빠짐), AI 로 보낼 때는 그림을 base64 로 넣는다(`inlineOwnerImgs`).
- 회차 키 `YYYY-g{1,2}mMM`(kind `hak`, 제목 ‘2026년 3월 고2 학력평가(서울)’) — `worker/attempts.js` EXAM 에 넣었다.
- 받기: EBSi 기출(`previousPaperListAjax.ajax`, targetCd D100/D200)의 문제지 `…_mun_*.pdf`·해설 `…_hsj_*.pdf` 를 `wdown.ebsi.co.kr/W61001/01exam/…` 에서(`list.tsv`). 정답은 해설 1쪽 표, 배점은 문항 글의 첫 `[N점]`(합 50 확인) — `ap.py`.
- 자르기 `crop_s.py`(crop.py + 단 나눔 `CROP_SPLIT`: 2025 고1 9월 0.48·10월 0.488, ‘※/＊ 확인 사항’ 상자 제외) → `hot.py` → `sets.py`(묶음 [a～b] 공통 자료를 두 문항 위에 붙이고 hot 자리를 내림, hot 다음에 한 번만). 파트 `t` 는 출제의도로 나눴다(DNA·단백질 구조는 i2 생명체 구성 물질).
