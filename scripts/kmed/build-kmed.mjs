// 한의학 기초(public/learn/aboutKoreanMedicine) 생성기 — scripts/psy/build-psy.mjs 를 복사해 바꾼 것 — 장 노트 chNN.html · 목차 index.html · 전 범위 퀴즈 quiz.html · main.js 장 순서.
// node scripts/kmed/build-kmed.mjs            전부 (모션 노트 motion.html 도 다시 만든다)
// node scripts/kmed/build-kmed.mjs ch05 ch06  그 장만 (목차·퀴즈·모션은 건드리지 않음 — 장 내용을 쓰는 중 점검용)
//
// 장 내용: content/chNN.mjs → export default { one, why, sum, full, quiz, say }
//   one  이 장에서 하나만 고른다면(한 문장)       why  왜 사슬 [["원인","결과"], …] 3~5칸
//   sum  ⚡ 요약 HTML(짧게)                       full 📖 상세 HTML(<h2> 절, <div data-motion="장면 제목"></div> 자리에 재생기)
//   quiz [{q, c:[보기 4개], a:정답 번호(0부터), why:"한 줄 해설"}, …]   say 말로 설명해 보기 질문(한 문장)
// 움직이는 그림: scripts/kmed/kmed-scenes*.js 의 S.push({…, file:'chNN.html'}) — build-motion.mjs 의 MOTION.kmed.
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { CHAPTERS, UNITS } from "./chapters.mjs";
import { motionLinks, buildMotion } from "../suneung/build-motion.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(HERE, "../../public/learn/aboutKoreanMedicine");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pad = (n) => String(n).padStart(2, "0");

async function load(ch) {
  const f = path.join(HERE, "content", ch.file.replace(".html", ".mjs"));
  if (!fs.existsSync(f)) return null;
  const m = (await import(pathToFileURL(f).href + "?t=" + Date.now())).default;
  for (const k of ["one", "why", "sum", "full", "quiz", "say"]) if (!m[k]) throw new Error(`${ch.file}: content 에 '${k}' 없음`);
  m.quiz.forEach((q, i) => {
    if (!q.q || !Array.isArray(q.c) || q.c.length < 3 || !(q.a >= 0 && q.a < q.c.length) || !q.why) throw new Error(`${ch.file}: quiz[${i}] 형식 오류`);
  });
  return m;
}

/* ───────── 공통 머리 · 옆 메뉴 ───────── */
const head = (title, desc, extra = "") => `<!DOCTYPE html>
<html lang="ko" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<script>(function(){try{var t=localStorage.getItem('kmed-theme');if(t)document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.add(localStorage.getItem('nm:view')==='sum'?'vw-sum':'vw-full')}catch(e){document.documentElement.classList.add('vw-full')}})()</script>
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="../shared/light-theme.css">
<link rel="stylesheet" href="../shared/views.css">
<script defer src="../shared/i18n.js"></script>
<script defer src="../shared/support.js"></script>
<script defer src="../shared/search.js"></script>
<script defer src="../shared/views.js"></script>
${extra}<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "5b7e3f1c91c242e3baa66c5d377d7a53"}'></script>
</head>`;

const aside = () => `<aside>
  <a href="../index.html" class="hub-back-link">↑ 통합 허브</a>
  <h1><a href="index.html">한의학 기초</a></h1>
  <div class="sub">KOREAN MEDICINE FROM ZERO</div>
  <nav>
    <ol>
      <li><a href="index.html" class="chap">🏠 목차</a></li>
${UNITS.map((u, ui) => `      <li class="nav-unit">${u.k} ${u.name}</li>
${CHAPTERS.filter((c) => c.u === ui).map((c) => `      <li><a href="${c.file}" class="chap">${c.n}. ${c.title}</a></li>`).join("\n")}`).join("\n")}
      <li class="nav-unit">모아 보기</li>
      <li><a href="motion.html" class="chap">🎬 움직이는 그림 전체</a></li>
      <li><a href="quiz.html" class="chap">📝 전 범위 퀴즈</a></li>
    </ol>
  </nav>
  <button id="theme-btn" onclick="toggleTheme()">다크 모드 전환</button>
</aside>`;

/* 움직이는 그림 끼우기: ids = motion.html 안 장면 번호들 */
const moEmbed = (ids, title) => `<div class="mo-embed"><iframe src="motion.html?embed&amp;only=${ids.join(",")}" loading="lazy" allowfullscreen title="${esc(title)} — 움직이는 그림"></iframe></div>`;

function quizHtml(quiz, tag = "") {
  return quiz.map((q, i) => `<div class="quiz-item" data-quiz>
  <div class="q">${tag ? `<span class="qz-tag">${tag}</span> ` : ""}Q${i + 1}. ${q.q}</div>
  <div class="qz-opts">${q.c.map((o, j) => `<button type="button"${j === q.a ? ' data-ok="1"' : ""}>${o}</button>`).join("")}</div>
  <div class="qz-why" hidden>${q.why}</div>
</div>`).join("\n");
}

/* ───────── 장 노트 ───────── */
function chapterPage(ch, m, mo) {
  const i = CHAPTERS.indexOf(ch), prev = CHAPTERS[i - 1], next = CHAPTERS[i + 1], unit = UNITS[ch.u];
  const byTitle = new Map(mo.map(([n, t]) => [t, n]));
  const used = new Set();
  let k = 0;
  const toc = [];
  let body = String(m.full).replace(/<h2>([\s\S]*?)<\/h2>/g, (x, t) => { k++; toc.push([k, t.replace(/<[^>]+>/g, "").replace(/^\d+\.\s*/, "")]); return `<h2 id="sec-${k}">${t}</h2>`; });
  body = body.replace(/<div data-motion="([^"]+)"><\/div>/g, (x, t) => {
    if (!byTitle.has(t)) throw new Error(`${ch.file}: 모션 장면 제목 없음 “${t}” — 있는 것: ${mo.map((y) => y[1]).join(" / ") || "(없음)"}`);
    const n = byTitle.get(t); used.add(n);
    return `<figure class="vw-mo"><figcaption><b>🎬 ${t}</b><a href="motion.html#s${n}">크게 보기 →</a></figcaption>${moEmbed([n], t)}</figure>`;
  });
  const rest = mo.filter(([n]) => !used.has(n));
  const why = `<ol class="why-chain">${m.why.map(([a, b]) => `<li><span>${a}</span><b>→</b><span>${b}</span></li>`).join("")}</ol>`;
  const sum = `<div class="vw-s">
<div class="one-card"><span class="label">이 장에서 하나만 고른다면</span><p>${m.one}</p>${why}</div>
${m.sum}
${mo.length ? `<h3 class="mo-h">🎬 움직이는 그림으로 한 번에 (${mo.length}개)</h3>\n${moEmbed(mo.map(([n]) => n), ch.title)}` : ""}
<p class="vw-next"><button type="button" class="cta" data-vw-go="full">📖 상세로 자세히 공부하기 →</button></p>
</div>`;
  const full = `<div class="vw-f">
<div class="one-card slim"><span class="label">이 장에서 하나만 고른다면</span><p>${m.one}</p></div>
<nav class="vw-toc" aria-label="이 장 차례"><b>이 장 차례</b><ol>${toc.map(([n, t]) => `<li><a href="#sec-${n}">${t}</a></li>`).join("")}</ol>${mo.length ? `<span class="vw-toc-n">🎬 움직이는 그림 ${mo.length}개가 본문 곳곳에 있습니다</span>` : ""}</nav>
${rest.length ? `<h2>움직이는 그림으로 보기</h2>\n${moEmbed(rest.map(([n]) => n), ch.title)}` : ""}
<div class="vw-body">
${body}
</div>
</div>`;
  return `${head(`${ch.n}. ${ch.title} — 한의학 기초`, `${ch.title}: ${ch.blurb}`)}
<body>
${aside()}
<main>
  <div class="page-nav"><a href="index.html">← 목차로</a></div>
  <section class="chapter" id="ch${ch.n}">
    <div class="chap-num">CHAPTER ${pad(ch.n)} · ${unit.k} ${unit.name}</div>
    <h2>${ch.title}</h2>
    <div class="en">${ch.en}</div>
    <div class="vw-bar" role="tablist" aria-label="보기 방식"><button type="button" role="tab" data-vw-go="sum">⚡ 요약</button><button type="button" role="tab" data-vw-go="full">📖 상세</button><span class="vw-hint">요약은 핵심만 · 상세는 절마다 설명과 움직이는 그림</span></div>
${sum}
${full}
    <h2 class="qz-h">✅ 확인 문제</h2>
    <p class="qz-lead">보기를 누르면 바로 채점하고 해설이 열립니다. 틀린 문제는 ‘내가 왜 그렇게 생각했나’를 한 줄로 적어 보세요.</p>
${quizHtml(m.quiz)}
    <div class="say"><span class="label">🗣️ 말로 설명해 보기</span>${m.say}<br><small>막히는 곳이 생기면 그 절만 다시 보면 됩니다.</small></div>
  </section>
  <div class="page-nav-bottom">${prev ? `<a href="${prev.file}">← ${prev.n}. ${prev.title}</a>` : `<a href="index.html">← 목차</a>`}<span class="spacer"></span>${next ? `<a href="${next.file}">${next.n}. ${next.title} →</a>` : `<a href="quiz.html">전 범위 퀴즈 →</a>`}</div>
</main>
<script src="js/main.js"></script>
</body>
</html>
`;
}

/* ───────── 목차 ───────── */
function indexPage(nScenes) {
  return `${head("한의학 기초 | 0부터 배우는 한의학", "한의학을 처음부터: 음양 · 오행 · 기혈 · 장부 · 경락 · 병인 · 사진 · 변증 · 치료 원칙 · 본초 · 방제 · 침구 · 동의보감 · 사상의학 · 양생 · 과학적 근거까지 17장. 장마다 요약/상세 두 보기와 움직이는 그림.")}
<body>
${aside()}
<main>
  <div class="hero">
    <h2>0부터 배우는 한의학</h2>
    <p>한의학 개론 범위를 <b>기초부터 순서대로</b> 17장에 담았습니다. ‘음양 · 오행 · 기 → 장부 · 경락 → 병의 원인과 진행 → 진찰과 변증 → 치료(원칙 · 한약 · 침) → 동의보감 · 사상의학 → 과학적 근거’ 순서로, 앞 장의 말이 뒤 장의 도구가 되게 놓았습니다.</p>
    <div class="tags"><span>17장</span><span>⚡ 요약 / 📖 상세</span><span>🎬 움직이는 그림 ${nScenes}개</span><span>✅ 장마다 확인 문제</span></div>
  </div>

  <section class="chapter">
    <div class="chap-num">HOW TO</div>
    <h2>이렇게 보세요</h2>
    <div class="steps">
      <div class="step">장마다 위에 <b>⚡ 요약 / 📖 상세</b> 단추가 있습니다. 요약은 ‘하나만 고른다면’과 핵심 표 · 함정만, 상세는 절마다 개념 → 왜 그렇게 보나 → 예 → 오해 순서로 풀어 씁니다. 고른 보기는 이 기기에 기억됩니다.</div>
      <div class="step">본문 곳곳의 <b>🎬 움직이는 그림</b>은 음양의 성쇠, 오행의 순환, 기혈의 흐름, 진찰에서 처방까지의 과정을 순서대로 보여 줍니다. 재생 막대에서 멈추고, 느리게(S), 반복(L), 크게(F) 볼 수 있습니다.</div>
      <div class="step">한의학의 설명 틀(음양 · 오행 · 경락 등)은 <b>‘한의학은 몸을 이렇게 본다’</b>로 소개하고, 과학으로 확인된 것과 아직 아닌 것은 장마다 <b>🔬 과학의 눈</b>으로 따로 적었습니다. 마지막 17장이 근거와 안전을 모아 정리합니다.</div>
    </div>
  </section>

${UNITS.map((u, ui) => `  <section class="chapter">
    <div class="chap-num">UNIT ${u.k}</div>
    <h2>${u.name}</h2>
    <div class="en">${u.d}</div>
    <div class="toc-grid">
${CHAPTERS.filter((c) => c.u === ui).map((c) => `      <a href="${c.file}" class="toc-card"><div class="num">CHAPTER ${pad(c.n)}</div><h3>${c.title}</h3><p>${c.blurb}</p></a>`).join("\n")}
    </div>
  </section>`).join("\n\n")}

  <section class="chapter">
    <div class="chap-num">REVIEW</div>
    <h2>모아 보기</h2>
    <div class="toc-grid">
      <a href="motion.html" class="toc-card"><div class="num">MOTION</div><h3>🎬 움직이는 그림 전체</h3><p>${nScenes}개 장면을 단원 순서로 이어 봅니다.</p></a>
      <a href="quiz.html" class="toc-card"><div class="num">QUIZ</div><h3>📝 전 범위 퀴즈</h3><p>17장 확인 문제에서 무작위 20문항.</p></a>
    </div>
  </section>

  <footer>한의학 기초 · 한의학 개론 범위 · 공부용 자료이며 진료를 대신하지 않습니다 — 증상이 있으면 한의사 · 의사와 상담하세요</footer>
</main>
<script src="js/main.js"></script>
</body>
</html>
`;
}

/* ───────── 전 범위 퀴즈(장마다 문제를 모아 무작위 20문항) ───────── */
function quizPage(all) {
  const data = all.map(({ ch, m }) => ({ n: ch.n, t: ch.title, f: ch.file, q: m.quiz }));
  return `${head("전 범위 퀴즈 — 한의학 기초", "한의학 기초 17장 확인 문제에서 무작위 20문항")}
<body>
${aside()}
<main>
  <div class="page-nav"><a href="index.html">← 목차로</a></div>
  <section class="chapter">
    <div class="chap-num">FINAL</div>
    <h2>전 범위 퀴즈</h2>
    <div class="en">20 random questions from all chapters</div>
    <p>17장 확인 문제(${data.reduce((a, d) => a + d.q.length, 0)}문항)에서 <b>무작위 20문항</b>을 뽑습니다. 문제마다 어느 장인지 붙어 있으니, 틀리면 그 장으로 돌아가세요.</p>
    <p><button type="button" class="cta" id="qz-new">🔀 새로 섞기</button> <span id="qz-score" class="qz-score"></span></p>
    <div id="qz-box"></div>
  </section>
</main>
<script>window.KMED_QUIZ=${JSON.stringify(data)};</script>
<script src="js/main.js"></script>
</body>
</html>
`;
}

/* main.js 의 장 순서 배열을 장 목록에 맞춘다 */
function syncOrder() {
  const f = path.join(DIR, "js/main.js");
  const s = fs.readFileSync(f, "utf8");
  const arr = `const CHAPTER_ORDER = [\n  'index.html',\n${CHAPTERS.map((c) => `  '${c.file}',`).join("\n")}\n  'quiz.html'\n];`;
  const out = s.replace(/const CHAPTER_ORDER = \[[\s\S]*?\];/, arr);
  if (out === s && !s.includes(arr)) throw new Error("main.js CHAPTER_ORDER 를 못 찾음");
  fs.writeFileSync(f, out);
}

const only = process.argv.slice(2).map((a) => a.replace(/\.(html|mjs)$/, "") + ".html");
const links = motionLinks("kmed");
const all = [];
for (const ch of CHAPTERS) {
  if (only.length && !only.includes(ch.file)) continue;
  const m = await load(ch);
  if (!m) { if (only.length) throw new Error(`${ch.file}: content 파일 없음`); console.log(ch.file, "내용 없음 — 건너뜀"); continue; }
  fs.writeFileSync(path.join(DIR, ch.file), chapterPage(ch, m, links[ch.file] || []));
  all.push({ ch, m });
  console.log(ch.file, `요약 ${m.sum.replace(/<[^>]+>/g, "").length}자 · 상세 ${m.full.replace(/<[^>]+>/g, "").length}자 · 문제 ${m.quiz.length} · 그림 ${(links[ch.file] || []).length}`);
}
if (!only.length) {
  const r = buildMotion("kmed");
  fs.writeFileSync(path.join(DIR, "index.html"), indexPage(r.n));
  fs.writeFileSync(path.join(DIR, "quiz.html"), quizPage(all));
  syncOrder();
  console.log("motion.html", r.n, "장면 · index.html · quiz.html · main.js");
}
