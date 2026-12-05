// 수능 국어 — 독서 · 문학 · 화법·작문 · 언어(문법) (content/ko-*.mjs, 전략은 content/st-ko.mjs)
import { note, tip, tbl, examsOf } from "./lib.mjs";
import { maps } from "./maps-korean.mjs";
import { styles } from "./content/style-korean.mjs";
import { quick } from "./content/quick-korean.mjs";
import { litWorksPage, litData } from "./lit-works-page.mjs";
import { motionLinks } from "./build-motion.mjs";

const load = async (n) => { try { return (await import(`./content/${n}.mjs`)).chapters; } catch { return []; } };
const ko2 = await load("ko-2");
const at = ko2.findIndex((c) => c.file === "08-classic-poetry.html") + 1;
const chapters = [...(await load("ko-1")), ...ko2.slice(0, at), ...(await load("ko-vocab")), ...(await load("ko-anthology")), ...ko2.slice(at), ...(await load("ko-3")), ...(await load("st-ko"))];
// 고전시가 명작 읽기의 작품 상자(.poem) 스타일
const extraCss = `
.poem { margin:20px 0; padding:16px 20px 14px; border:1px solid var(--border); border-left:4px solid var(--accent); border-radius:12px; background:var(--bg-card); }
.poem-h { display:flex; flex-wrap:wrap; align-items:baseline; gap:2px 12px; margin-bottom:10px; }
.poem-h b { font-family:var(--font-display); font-size:1.08em; color:var(--text); }
.poem-h span { font-size:.8em; color:var(--text-mute); }
.poem-t { margin:0 0 12px; font-size:1.02em; line-height:2; color:var(--text); }
.poem-g { margin:0 0 10px; padding:8px 12px; border-radius:8px; background:var(--bg-elevated); font-size:.88em; line-height:1.75; }
.poem-g b { margin-right:6px; color:var(--accent); }
.poem-r { margin:0; font-size:.92em; line-height:1.75; }
@media (max-width:640px) { .poem { padding:14px 14px 12px; } .poem-t { font-size:.98em; } }`;
// 모션 노트 장면 중 이 장 file 이 붙은 것을 장 노트의 '🎬 모션으로 보기' 링크로
const ml = motionLinks("korean");
for (const c of chapters) if (ml[c.file]) c.motion = ml[c.file];
const N = examsOf("korean").length;

export const spec = {
  sub: "korean", views: true, styles, quick, folder: "aboutSuneungKorean", label: "수능 국어", short: "국어", color: "#b45309",
  glow: "rgba(180,83,9,0.12)", border: "rgba(180,83,9,0.16)",
  asideSub: "수능 국어 — 독서·문학·화법·작문·언어 + 기출",
  h1: "수능 국어,<br><em>독서·문학·화법·언어</em><br>파트별로",
  authors: "45문항 · 80분 · 선택과목 없음 · 예시문항 + 기출 시험지 " + N + "회 풀어보기",
  affiliation: "독서 5파트 · 문학 7파트 · 화법·작문 · 언어(문법) · 전략 · 수능 풀어보기(채점)",
  summary: true, summaryBlurb: "파트별 표·기호·함정을 카드 한 장씩에 — 시험 직전 훑어보기용", maps, extraCss,
  motion: true, motionBlurb: "문학 개념을 움직이는 그림으로 — 화자·시점·구성·갈래·형식, 독서·문법 한 장면씩", kind: "paper", qn: 45, minutes: 80,
  practiceBlurb: `평가원 예시문항 + 기출 시험지 ${N}회 · 45문항 · 답안지 채점`,
  chapters,
  extraLinks: [{ href: "lit-works.html", label: "🎞 문학 작품 줄거리", num: "WORKS", blurb: "작품마다 주제·표현·출제 포인트 카드 · ▶ 줄거리·시상 흐름 재생 · 회독 체크" }],
  intro: `<h2>이 노트가 다루는 것</h2>
<p>수능 국어의 출제 과목은 <strong>화법과 언어 · 독서와 작문 · 문학</strong>이고 선택과목이 없습니다. 이 노트는 <strong>독서</strong>와 <strong>문학</strong>을 갈래별로, <strong>화법·작문</strong>과 <strong>언어(문법)</strong>를 한 파트씩 나눠 지문을 읽는 절차와 선지를 가르는 기준을 정리했습니다. 국어는 외워서 푸는 과목이 아니라 <em>읽는 순서와 판단 기준</em>을 익히는 과목이라, 각 파트는 개념 → 읽는 절차 → 오답 패턴 → 직접 만든 예제 → 짝짓기·퀴즈로 구성했습니다. 실제 시험지로 풀어 보는 <em>수능 풀어보기</em>는 시험지 전체를 그대로 보여 주고 답안지로 채점합니다.</p>
${note("시험 구조", "80분 · 45문항 · 100점. 모든 수험생이 같은 문제를 풉니다. 모두 5지 선다이며 점수는 2점·3점 문항으로 나뉩니다.")}
<h2>파트 구성</h2>
${tbl(["영역", "파트", "핵심"], [["독서", "1 총론 · 2 인문·철학·예술 · 3 사회·경제·법 · 4 과학·기술 · 5 주제 통합", "구조 파악·선지 판별·〈보기〉 적용"], ["문학", "6 현대시 · 7 현대소설 · 8 고전시가 · 9 고전시가 빈출 어휘 · 10 고전시가 명작 읽기 · 11 고전소설·수필 · 12 극·수필·복합", "표현·서술상 특징·감상"], ["화법·작문·언어", "13 화법·작문 · 14 언어(문법)", "발표·토론·작문 / 문법"]])}
${tip("독서는 문단 구조(핵심어 → 관계)를 붙잡는 훈련이 먼저입니다. 문학은 작품 갈래별 ‘묻는 방식’이 정해져 있으니 6 현대시부터 차례로 한 갈래씩 잡으세요. 화법·작문과 문법은 모두 출제 범위라 둘 다 봅니다.")}`,
  after: `<h2>기출 데이터</h2><p>평가원 <strong>수능 예시문항</strong>(45문항)과 2018~2027학년도 수능·6월·9월 모의평가 <strong>${N - 1}회</strong> 시험지의 지문·문항 이미지와 정답·배점이 들어 있습니다. 2022~2027학년도 시험지는 1~34번 뒤에 화법과 작문 구역과 언어와 매체 구역(각 35~45번)이 따로 있어, 풀어보기에서 하나를 골라 풉니다. 지문은 단(段) 단위 이미지로 이어 붙여 보여 줍니다.</p>`,
};
// 문학 작품 카드 쪽(주제·표현·출제 포인트 + ▶ 내용 재생) — 국어 노트와 함께 생성
spec.extra = { "lit-works.html": litWorksPage(spec), "lit-play-data.js": litData() };
