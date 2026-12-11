// 과목별 모션 노트 생성: 물리학Ⅰ 모션 노트(손으로 만든 정적 파일)의 플레이어 엔진 + <과목>-scenes.js 의 장면들.
// node scripts/suneung/build-motion.mjs [과목…] — 인자가 없으면 전부 만든다. 물리 노트의 엔진을 고치면 다시 돌린다.
// 장면에 file:'<장 파일>'을 적어 두면 motionLinks()가 그 장 노트의 '🎬' 링크(합본 안의 장면 번호)를 만든다.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { LEARN } from "./lib.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const u = (k, name, c) => ({ k, name, c });
export const MOTION = {
  bio1: {
    folder: "aboutSuneungBio1", name: "생명과학Ⅰ", scenes: "bio-scenes.js", intro: "#7BE07F",
    footer: "2015 개정 교육과정 생명과학Ⅰ 범위 기준 · 그림 속 수치는 개념 설명용 예시값",
    units: [u("Ⅰ", "생명과학의 이해", "#7BE07F"), u("Ⅱ", "사람의 물질대사", "#F4B544"), u("Ⅲ", "항상성과 몸의 조절", "#4FD1E8"), u("Ⅳ", "유전", "#FF7A8A"), u("Ⅴ", "생태계와 상호 작용", "#B69CFF")],
  },
  korean: {
    folder: "aboutSuneungKorean", name: "국어", scenes: ["korean-scenes.js", "korean-scenes-2.js", "korean-scenes-3.js"], sort: true, intro: "#F4B544",
    footer: "수능 국어 범위 기준 · 그림 속 예시는 개념 설명용으로 새로 만든 것",
    units: [u("Ⅰ", "현대시", "#F4B544"), u("Ⅱ", "현대 소설", "#FF7A8A"), u("Ⅲ", "고전 시가", "#7BE07F"), u("Ⅳ", "고전 산문·극·수필", "#B69CFF"), u("Ⅴ", "독서·문법", "#4FD1E8")],
  },
  math: {
    folder: "aboutSuneungMath", name: "수학", scenes: ["math-scenes.js", "math-scenes-2.js", "math-scenes-3.js", "math-scenes-4.js"], sort: true, intro: "#B69CFF",
    footer: "대수·미적분Ⅰ·확률과 통계 범위 기준 · 그림 속 수치는 개념 설명용 예시값",
    units: [u("Ⅰ", "대수", "#F4B544"), u("Ⅱ", "미적분Ⅰ", "#4FD1E8"), u("Ⅲ", "확률과 통계", "#7BE07F")],
  },
  english: {
    folder: "aboutSuneungEnglish", name: "영어", scenes: ["english-scenes.js", "english-scenes-2.js", "english-scenes-3.js"], sort: true, intro: "#4FD1E8",
    footer: "수능 영어 범위 기준 · 그림 속 영어 문장은 개념 설명용으로 새로 만든 것",
    units: [u("Ⅰ", "듣기", "#4FD1E8"), u("Ⅱ", "대의·세부", "#F4B544"), u("Ⅲ", "어법·어휘", "#7BE07F"), u("Ⅳ", "빈칸·간접 쓰기", "#FF7A8A"), u("Ⅴ", "장문", "#B69CFF")],
  },
  // 통합과학·통합사회: 장면이 많아 파일을 나눴다(scenes 가 배열 — 적힌 순서로 잇는다. 첫 파일에 도구와 인트로).
  // sort: 장면 묶음(/* ───────── 머리 주석부터 다음 머리까지)을 file:'NN-…' 장 순서로 다시 놓는다 — 나중에 보탠 조각의 장면도 제 장 자리로 간다.
  //   각 파일의 첫 머리 주석 앞(도구·상수)은 맨 앞에 파일 순서대로 둔다. draw() 는 다 읽은 뒤에 불리므로 묶음 안 상수의 순서는 상관없다(장면 객체를 만들 때 바로 쓰는 상수만 조심).
  intsci: {
    folder: "aboutSuneungIntScience", name: "통합과학", scenes: ["intsci-scenes.js", "intsci-scenes-1.js", "intsci-scenes-2.js", "intsci-scenes-3.js", "intsci-scenes-4.js"], sort: true, intro: "#4FD1E8",
    footer: "2022 개정 교육과정 통합과학1·2 범위 기준 · 그림 속 수치는 개념 설명용 예시값", practiceLabel: "📝 예시문항 풀어보기",
    units: [u("Ⅰ", "과학의 기초", "#F4B544"), u("Ⅱ", "물질과 규칙성", "#B69CFF"), u("Ⅲ", "시스템과 상호작용", "#4FD1E8"), u("Ⅳ", "변화와 다양성", "#7BE07F"), u("Ⅴ", "환경과 에너지", "#FF9A4D"), u("Ⅵ", "과학과 미래 사회", "#FF7A8A")],
  },
  intsoc: {
    folder: "aboutSuneungIntSocial", name: "통합사회", scenes: ["intsoc-scenes.js", "intsoc-scenes-1.js", "intsoc-scenes-2.js", "intsoc-scenes-3.js", "intsoc-scenes-4.js"], sort: true, intro: "#F4B544",
    footer: "2022 개정 교육과정 통합사회1·2 범위 기준 · 그림 속 사례·수치는 개념 설명용 예시", practiceLabel: "📝 예시문항 풀어보기",
    units: [u("Ⅰ", "관점과 행복", "#F4B544"), u("Ⅱ", "환경·문화·공간", "#7BE07F"), u("Ⅲ", "인권과 정의", "#FF7A8A"), u("Ⅳ", "시장과 세계", "#4FD1E8"), u("Ⅴ", "미래와 지속가능한 삶", "#B69CFF")],
  },
  // 심리학 기초(수능 과목 아님): 장면은 scripts/psy/ 에 있고, 장 노트는 scripts/psy/build-psy.mjs 가 같은 폴더(aboutPsy/chNN.html)에 만든다.
  psy: {
    folder: "aboutPsy", name: "심리학", back: "← 심리학 기초", noPractice: true, sort: true, intro: "#B69CFF",
    scenes: ["../psy/psy-scenes.js", "../psy/psy-scenes-1.js", "../psy/psy-scenes-2.js", "../psy/psy-scenes-3.js", "../psy/psy-scenes-4.js", "../psy/psy-scenes-5.js"],
    footer: "심리학 개론 범위 · 그림 속 수치와 사례는 개념 설명용 예시",
    units: [u("Ⅰ", "심리학의 기초", "#B69CFF"), u("Ⅱ", "마음의 작동", "#4FD1E8"), u("Ⅲ", "사람과 개인차", "#7BE07F"), u("Ⅳ", "사회 속의 나", "#F4B544"), u("Ⅴ", "마음의 건강", "#FF7A8A")],
  },
  // 한의학 기초: 장면은 scripts/kmed/ 에 있고, 장 노트는 scripts/kmed/build-kmed.mjs 가 같은 폴더(aboutKoreanMedicine/chNN.html)에 만든다.
  kmed: {
    folder: "aboutKoreanMedicine", name: "한의학", back: "← 한의학 기초", noPractice: true, sort: true, intro: "#F4B544",
    scenes: ["../kmed/kmed-scenes.js", "../kmed/kmed-scenes-1.js", "../kmed/kmed-scenes-2.js", "../kmed/kmed-scenes-3.js", "../kmed/kmed-scenes-4.js"],
    footer: "한의학 개론 범위 · 공부용 그림이며 진료를 대신하지 않음 · 그림 속 예는 개념 설명용",
    units: [u("Ⅰ", "한의학의 바탕", "#F4B544"), u("Ⅱ", "몸과 병", "#7BE07F"), u("Ⅲ", "진단", "#4FD1E8"), u("Ⅳ", "치료", "#FF7A8A"), u("Ⅴ", "한국 한의학과 오늘", "#B69CFF")],
  },
};

const PHYSICS = path.join(LEARN, "aboutSuneungPhysics1/motion.html");
// 장면 소스: 물리는 손으로 만든 motion.html 자체, 나머지는 <과목>-scenes.js (아직 없으면 빈 문자열)
const sceneFiles = (key) => [].concat(MOTION[key].scenes).map((f) => path.join(HERE, f));
const scenesSrc = (key, files) => {
  if (key === "physics1") return fs.readFileSync(PHYSICS, "utf8");
  const srcs = (files || sceneFiles(key)).filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, "utf8"));
  if (!MOTION[key].sort) return srcs.join("\n");
  const pre = [], blocks = [];
  for (const src of srcs) {
    const parts = src.split(/(?=^\/\* ───────── )/m);
    if (!/^\/\* ───────── /.test(parts[0])) pre.push(parts.shift());
    for (const b of parts) blocks.push({ b, f: (b.match(/file:'([^']*)'/) || [])[1] || "", u: +((b.match(/S\.push\(\{u:(-?\d+)/) || [])[1] ?? -1) });
  }
  blocks.forEach((x, i) => (x.i = i));
  // 단원(u) → 장 파일 → 원래 순서. 국어처럼 장 번호와 단원 순서가 다른 과목도 단원 묶음이 흐트러지지 않는다
  blocks.sort((a, b) => a.u - b.u || (a.f < b.f ? -1 : a.f > b.f ? 1 : a.i - b.i));
  return pre.join("\n") + "\n" + blocks.map((x) => x.b).join("");
};

/* 장면 목록(합본 안 번호 i, title, file)을 소스에서 읽는다. 인트로가 0번이다. */
function sceneList(src) {
  const at = [...src.matchAll(/S\.push\(\{u:(-?\d+)/g)].map((m) => ({ i: m.index, u: +m[1] }));
  return at.map((a, k) => {
    const body = src.slice(a.i, k + 1 < at.length ? at[k + 1].i : src.length);
    return { i: k, u: a.u, title: (body.match(/title:'([^']*)'/) || [])[1], file: (body.match(/file:'([^']*)'/) || [])[1] };
  });
}

/** 장 파일 → [[장면 번호, 제목], …] (장 노트의 '🎬' 링크용). key 는 MOTION 의 과목 또는 'physics1' */
export function motionLinks(key) {
  const out = {};
  for (const s of sceneList(scenesSrc(key))) if (s.file) (out[s.file] ||= []).push([s.i, s.title]);
  return out;
}

/** 과목 모션 노트 HTML 전체(파일로 쓰기 전) */
export function renderMotion(key, files) {   // files: 장면 파일을 따로 줄 때(motion-try.mjs — 조각 하나만 시험)
  const cfg = MOTION[key];
  const src = fs.readFileSync(PHYSICS, "utf8");
  const scenes = scenesSrc(key, files);
  const n = sceneList(scenes).filter((s) => s.u >= 0).length;

  const iIntro = src.indexOf("/* ───────── 0. 인트로");
  const iM = src.indexOf("function M(c,s,x,y,o={})");
  const iM1 = src.indexOf("/* ───────── Ⅰ-1 등가속도");
  const iPlayer = src.indexOf("/* ───────── 플레이어");
  if ([iIntro, iM, iM1, iPlayer].some((i) => i < 0)) throw new Error("physics motion markers not found");

  let head = src.slice(0, iIntro);
  const mFn = src.slice(iM, iM1);
  let player = src.slice(iPlayer);

  const rep = (s, a, b) => {
    if (!s.includes(a)) throw new Error("missing: " + a.slice(0, 40));
    return s.replace(a, b);
  };
  head = rep(head, "<title>물리학Ⅰ 모션 노트</title>", `<title>${cfg.name} 모션 노트</title>`);
  head = rep(head, "물리학Ⅰ <span>모션 노트</span>", `${cfg.name} <span>모션 노트</span>`);
  head = rep(head, "← 수능 물리학Ⅰ 노트", cfg.back || `← 수능 ${cfg.name} 노트`);
  if (cfg.noPractice) head = rep(head, ` · <a class="back" href="practice.html">📝 기출 풀어보기</a>`, "");
  else if (cfg.practiceLabel) head = rep(head, "📝 기출 풀어보기", cfg.practiceLabel);   // 기출이 없고 예시문항만 있는 과목
  const reN = (s, re, b) => { if (!re.test(s)) throw new Error("missing: " + re); return s.replace(re, b); };
  head = reN(head, /\d+개 핵심 개념을/, `${n}개 핵심 개념을`);
  head = reN(head, /01 \/ \d+/, `01 / ${n + 1}`);
  head = rep(head, "2015 개정 교육과정 물리학Ⅰ 범위 기준 · 그림 속 수치는 개념 설명용 예시값", cfg.footer);
  head = rep(head, "grid-template-columns:repeat(3,minmax(0,1fr))", "grid-template-columns:repeat(auto-fit,minmax(260px,1fr))");
  const units = cfg.units.map((x) => `{k:'${x.k}',name:'${x.name}',c:'${x.c}'}`).join(",");
  head = head.replace(/const UNITS=\[.*?\];/s, () => `const UNITS=[${units}];`);
  if (!head.includes(`name:'${cfg.units[0].name}',c:`)) throw new Error("UNITS not replaced");
  player = rep(player, "<span class=\"n\">${x.n}</span>", "<span class=\"n\">${x.n||''}</span>");
  player = rep(player, "const cnt=[0,0,0];", `const cnt=[${cfg.units.map(() => 0)}];`);
  player = rep(player, "<b>INTRO</b> 물리학Ⅰ 전체 지도", `<b>INTRO</b> ${cfg.name} 전체 지도`);
  player = rep(player, "s.u<0?C.u1:UNITS[s.u].c", `s.u<0?'${cfg.intro}':UNITS[s.u].c`);

  return { html: head + mFn + "\n" + scenes + "\n" + player, n };
}

export function buildMotion(key) {
  const { html, n } = renderMotion(key);
  const dest = path.join(LEARN, MOTION[key].folder, "motion.html");
  fs.writeFileSync(dest, html);
  return { dest, bytes: html.length, n };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const keys = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(MOTION);
  for (const k of keys) {
    if (!MOTION[k]) throw new Error("모르는 과목: " + k);
    if (!fs.existsSync(sceneFiles(k)[0])) { console.log(k, "장면 파일 없음 — 건너뜀"); continue; }
    const r = buildMotion(k);
    console.log(k, r.n, "개념 →", path.relative(process.cwd(), r.dest), r.bytes, "bytes");
  }
}
