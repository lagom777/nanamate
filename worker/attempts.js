// ex = 수능 예시문항(2028학년도 체제 안내용 문제지)
const EXAM = /^[0-9]{4}-(?:csat|jun|sep|ex|g[12]m(?:0[1-9]|1[0-2]))$/;   // g2m03 = 고2 3월 교육청 학력평가
const SUB = /^[a-z][a-z0-9]{0,15}$/;

export function validExam(s) { return typeof s === 'string' && EXAM.test(s); }
export function validSub(s) { return typeof s === 'string' && SUB.test(s); }

export function parseAttempts(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || !Array.isArray(body.attempts)) return { ok: false };
  if (body.attempts.length > 200) return { ok: false };
  const attempts = [];
  for (const a of body.attempts) {
    if (!a || typeof a !== 'object' || Array.isArray(a)) return { ok: false };
    if (!validExam(a.exam) || !validSub(a.sub)) return { ok: false };
    if (!Number.isInteger(a.q) || a.q < 1 || a.q > 99) return { ok: false };
    if (!Number.isInteger(a.picked) || a.picked < 0 || a.picked > 999) return { ok: false };
    if (a.ok !== 0 && a.ok !== 1) return { ok: false };
    if (!Number.isInteger(a.ts) || a.ts < 0 || !Number.isSafeInteger(a.ts)) return { ok: false };
    let ms = null;
    if (a.ms != null) {
      if (!Number.isInteger(a.ms) || a.ms < 0 || a.ms > 3600000) return { ok: false };
      ms = a.ms;
    }
    let mode = null;
    if (a.mode != null) {
      if (a.mode !== 'exam' && a.mode !== 'practice') return { ok: false };
      mode = a.mode;
    }
    attempts.push({ exam: a.exam, sub: a.sub, q: a.q, picked: a.picked, ok: a.ok, ts: a.ts, ms, mode });
  }
  return { ok: true, attempts };
}
