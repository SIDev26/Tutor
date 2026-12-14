export type SkillStatus =
  | "NOT_STARTED"
  | "LEARNING"
  | "PRACTICING"
  | "ALMOST_THERE"
  | "MASTERED"
  | "REVIEW_DUE";

export type MasteryAttempt = {
  correct: boolean;
  level: "SUPPORT" | "STANDARD" | "APPLY";
  hintsUsed: number;
  themed: boolean;
  sessionId: string;
  at: string;
};

const DAY = 24 * 60 * 60 * 1000;

function gateReady(attempts: MasteryAttempt[]): boolean {
  const scored = attempts.filter((item) => item.level !== "SUPPORT");
  const lastTen = scored.slice(-10);
  const correct = lastTen.filter((item) => item.correct);
  const independent = correct.filter((item) => item.hintsUsed <= 1);
  const applied = correct.some((item) => item.themed || item.level === "APPLY");
  const sessions = new Set(correct.map((item) => item.sessionId));
  return lastTen.length >= 10 && correct.length >= 8 && independent.length >= 6 && applied && sessions.size >= 2;
}

export function masteryDecision(attempts: MasteryAttempt[], now: Date): {
  status: SkillStatus;
  criteriaMetAt: string | null;
  retentionDue: boolean;
} {
  const scored = attempts.filter((item) => item.level !== "SUPPORT");
  let criteriaMetAt: string | null = null;
  for (let index = 0; index < attempts.length; index += 1) {
    if (gateReady(attempts.slice(0, index + 1))) {
      criteriaMetAt = attempts[index]!.at;
      break;
    }
  }
  if (!criteriaMetAt) {
    if (scored.length === 0) return { status: "NOT_STARTED", criteriaMetAt: null, retentionDue: false };
    if (scored.length < 4) return { status: "LEARNING", criteriaMetAt: null, retentionDue: false };
    return { status: "PRACTICING", criteriaMetAt: null, retentionDue: false };
  }
  const met = new Date(criteriaMetAt).getTime();
  const retained = attempts.some((item) => {
    const at = new Date(item.at).getTime();
    return at - met >= 2 * DAY && item.correct && item.level !== "SUPPORT" && item.hintsUsed <= 1;
  });
  if (retained) return { status: "MASTERED", criteriaMetAt, retentionDue: false };
  if (now.getTime() - met >= 2 * DAY) return { status: "ALMOST_THERE", criteriaMetAt, retentionDue: true };
  return { status: "ALMOST_THERE", criteriaMetAt, retentionDue: false };
}
