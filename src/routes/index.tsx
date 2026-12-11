import { createFileRoute } from "@tanstack/react-router";
import { LabHeader } from "@/components/lab/shell";

export const Route = createFileRoute("/")({ component: Home });

const TRACKS = [
  { href: "/learn/aboutSuneungKorean/index.html", tag: "국어", title: "수능 국어", blurb: "독서·문학·화법·작문·언어 정리, 예시문항·기출 시험지 채점." },
  { href: "/learn/aboutSuneungMath/index.html", tag: "수학", title: "수능 수학", blurb: "대수·미적분Ⅰ·확률과 통계 정리, 예시문항·기출 채점." },
  { href: "/learn/aboutSuneungEnglish/index.html", tag: "영어", title: "수능 영어", blurb: "듣기·독해 유형 정리, 기출 채점과 듣기 음성·대본." },
  { href: "/learn/aboutSuneungHistory/index.html", tag: "필수", title: "수능 한국사", blurb: "시대별 정리, 모션 노트, 영토 지도, 기출 채점." },
  { href: "/learn/aboutSuneungIntSocial/index.html", tag: "탐구", title: "수능 통합사회", blurb: "통합사회1·2 정리, 모션 노트, 평가원 예시문항 풀어보기." },
  { href: "/learn/aboutSuneungIntScience/index.html", tag: "탐구", title: "수능 통합과학", blurb: "통합과학1·2 정리, 모션 노트, 평가원 예시문항 풀어보기." },
  { href: "/learn/aboutSuneungArchive/index.html", tag: "복습", title: "지난 수능 복습", blurb: "2027학년도 수능까지의 선택과목 시험(과탐·사탐·옛 수학)." },
];

function Home() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <LabHeader />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">
          2027 수능 · 국어 · 수학 · 영어 · 과학탐구
        </p>
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
          과목마다 파트별 노트와 실제 기출
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
          과목마다 파트별로 개념을 읽고, 짝짓기와 선택 문제로 확인한 뒤 실제 기출을
          풀어 봅니다.{" "}
          <a href="/learn/" className="text-fg underline-offset-2 hover:underline">
            다른 강의 노트
          </a>
          도 허브에서 열 수 있습니다.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((row) => (
            <li key={row.href}>
              <a
                href={row.href}
                className="group flex h-full flex-col rounded-xl border border-line bg-elevated p-3.5 no-underline transition-colors hover:border-line-strong sm:p-4"
              >
                <p className="text-[12px] text-muted">{row.tag}</p>
                <h2 className="mt-0.5 text-[17px] font-semibold leading-snug tracking-tight">
                  {row.title}
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{row.blurb}</p>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
