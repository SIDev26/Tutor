import { BENCHMARK_BY_CODE, BENCHMARKS, WORLDS } from "@/saige/benchmarks";
import { buildItem, type Level, type ThemeId } from "@/saige/items";
import { levelFor, sessionSlots, targetSkill } from "@/saige/plan";
import { masteryDecision, type MasteryAttempt } from "@/saige/mastery";
import { addDays, nextReview } from "@/saige/review";
import { nextDiagnosticItem, type DiagnosticResult, type DiagnosticState } from "@/saige/diagnostic";
import { flavorPrompt } from "@/demo/flavor";
import { worldIdFor, type WorldChoice } from "@/lib/interest";
import { prisma } from "@/server/db";

function themeOf(value: string): ThemeId {
  return worldIdFor(value) === "tennis" ? "sports" : "space";
}

export async function mapFor(childId: string) {
  const child = await prisma.child.findUnique({ where: { id: childId } });
  if (!child) return null;
  const [progress, collectibles, streak] = await Promise.all([
    prisma.saigeProgress.findMany({ where: { childId } }),
    prisma.saigeCollectible.findMany({ where: { childId } }),
    prisma.saigeStreak.findUnique({ where: { childId } }),
  ]);
  const state = new Map(progress.map((row) => [row.skillCode, row.state]));
  return {
    nickname: child.nickname,
    grade: child.grade,
    theme: worldIdFor(child.interest),
    minutes: child.dailyMinutes,
    readAloud: child.readAloud || child.grade <= 2,
    worlds: WORLDS.map((world) => ({
      ...world,
      steps: BENCHMARKS.filter((skill) => skill.strand === world.strand && skill.phase === "P0" && skill.grade <= child.grade && skill.grade >= 2).map((skill) => ({
        code: skill.code,
        title: skill.childTitle,
        grade: skill.grade,
        state: state.get(skill.code) ?? "NOT_STARTED",
      })),
    })),
    collectibles: collectibles.map((item) => item.skillCode),
    streak: streak?.current ?? 0,
    freezes: streak?.freezesAvailable ?? 2,
  };
}

export async function beginSession(childId: string, kind: "DIAGNOSTIC" | "DAILY") {
  const child = await prisma.child.findUnique({ where: { id: childId } });
  if (!child) throw new Error("Child not found.");
  await prisma.saigeSession.updateMany({
    where: { childId, status: "ACTIVE" },
    data: { status: "COMPLETE", endedAt: new Date() },
  });
  return prisma.saigeSession.create({
    data: { childId, kind, plannedMinutes: kind === "DIAGNOSTIC" ? 14 : child.dailyMinutes, status: "ACTIVE" },
  });
}

type PublicItem = {
  mode: "item";
  attemptId: string;
  prompt: string;
  choices: { id: string; text: string }[];
  itemType: string;
  skillCode: string;
  skillTitle: string;
  level: Level;
  theme: WorldChoice;
  listen: boolean;
  visual: unknown;
  index: number;
  total: number;
  nickname: string;
  grade: number;
};

export async function playState(childId: string): Promise<
  | PublicItem
  | { mode: "done"; nickname: string; minutes: number; correct: number; answered: number; earned: string[]; kind: string }
  | { mode: "map" }
> {
  const session = await prisma.saigeSession.findFirst({
    where: { childId, status: "ACTIVE" },
    include: { answers: { orderBy: { createdAt: "asc" } }, child: true },
    orderBy: { startedAt: "desc" },
  });
  if (!session) return { mode: "map" };
  const elapsed = Date.now() - session.startedAt.getTime();
  const answered = session.answers.filter((row) => row.given);
  const diagnostic = session.kind === "DIAGNOSTIC";
  const minuteCap = diagnostic ? Math.min(session.plannedMinutes, 14) : session.plannedMinutes;
  const slots = sessionSlots(session.plannedMinutes);
  const itemCap = diagnostic ? 15 : slots.review + slots.core + slots.close;
  if (elapsed >= minuteCap * 60 * 1000 || answered.length >= itemCap) {
    return finish(session.id);
  }
  const pending = session.answers.find((row) => !row.given);
  const item = pending ?? (await makeNext(session.id, session.childId, session.kind, session.child.grade, session.child.interest, session.child.nickname, answered.length));
  const choices = JSON.parse(item.choicesJson) as { id: string; text: string; correct?: boolean }[];
  return {
    mode: "item",
    attemptId: item.id,
    prompt: item.prompt,
    choices: choices.map(({ id, text }) => ({ id, text })),
    itemType: item.itemType,
    skillCode: item.skillCode,
    skillTitle: BENCHMARK_BY_CODE.get(item.skillCode)?.childTitle ?? item.skillCode,
    level: item.level as Level,
    theme: worldIdFor(session.child.interest),
    listen: session.child.readAloud || session.child.grade <= 2 || session.kind === "DIAGNOSTIC",
    visual: JSON.parse(item.visualJson || "{}"),
    index: answered.length + 1,
    total: itemCap,
    nickname: session.child.nickname,
    grade: session.child.grade,
  };
}

async function makeNext(sessionId: string, childId: string, kind: string, grade: number, interest: string, name: string, answeredCount: number) {
  const progress = await prisma.saigeProgress.findMany({ where: { childId } });
  let code = targetSkill(grade, progress.map((row) => ({ code: row.skillCode, state: row.state })))?.code;
  let level: Level = "STANDARD";
  let listen = grade <= 2;
  if (kind === "DIAGNOSTIC") {
    const answers = await prisma.saigeAnswer.findMany({ where: { sessionId, given: { not: null } } });
    const state: DiagnosticState = {
      grade,
      results: answers.map((row) => ({
        code: row.skillCode,
        result: (row.correct ? "clean" : "miss") as DiagnosticResult,
      })),
      probed: answers.map((row) => row.skillCode),
    };
    const next = nextDiagnosticItem(state);
    code = next?.code ?? code;
    listen = Boolean(next?.listen);
    level = "STANDARD";
  } else if (code) {
    const recent = await prisma.saigeAnswer.findMany({
      where: { childId, skillCode: code, given: { not: null } },
      orderBy: { createdAt: "desc" },
      take: 3,
    });
    level = levelFor(
      recent.filter((row) => row.correct === false).length,
      recent.filter((row) => row.correct).length,
    );
  }
  code = code ?? BENCHMARKS.find((skill) => skill.phase === "P0" && skill.grade === Math.min(grade, 5))?.code ?? "MA.3.NSO.2.1";
  const world = worldIdFor(interest);
  const built = buildItem({
    code,
    level,
    theme: themeOf(interest),
    name,
    seed: answeredCount + 1 + grade * 17,
    listen,
  });
  return prisma.saigeAnswer.create({
    data: {
      sessionId,
      childId,
      skillCode: code,
      level,
      itemType: built.itemType,
      prompt: flavorPrompt(world, built.prompt),
      choicesJson: JSON.stringify(built.choices),
      visualJson: JSON.stringify({ visual: built.visual, hints: built.hints }),
      answer: built.answer,
      themed: built.themed,
    },
  });
}

export async function submitAnswer(childId: string, attemptId: string, choiceId: string) {
  const row = await prisma.saigeAnswer.findFirst({ where: { id: attemptId, childId } });
  if (!row) throw new Error("That problem is gone.");
  if (row.given) return { correct: Boolean(row.correct), answer: row.answer, calm: false };
  const choices = JSON.parse(row.choicesJson) as { id: string; text: string; correct?: boolean }[];
  const picked = choices.find((choice) => choice.id === choiceId);
  const correct = Boolean(picked?.correct) || (picked ? picked.text === row.answer : false);
  await prisma.saigeAnswer.update({
    where: { id: row.id },
    data: { given: picked?.text ?? choiceId, correct },
  });
  await refreshProgress(childId, row.skillCode);
  const recent = await prisma.saigeAnswer.findMany({
    where: { sessionId: row.sessionId, given: { not: null } },
    orderBy: { createdAt: "desc" },
    take: 2,
  });
  const calm = recent.length >= 2 && recent.every((item) => item.correct === false);
  const stored = JSON.parse(row.visualJson || "{}") as { hints?: string[] };
  return { correct, answer: row.answer, calm, hint: stored.hints?.[Math.min(row.hintsUsed, 3)] ?? "Look at one part of the problem." };
}

export async function revealHint(childId: string, attemptId: string) {
  const row = await prisma.saigeAnswer.findFirst({ where: { id: attemptId, childId } });
  if (!row) throw new Error("That problem is gone.");
  const stored = JSON.parse(row.visualJson || "{}") as { hints?: string[] };
  const index = Math.min(row.hintsUsed, 3);
  await prisma.saigeAnswer.update({ where: { id: row.id }, data: { hintsUsed: index + 1 } });
  return { hint: stored.hints?.[index] ?? "Try the next small step.", step: index + 1 };
}

async function refreshProgress(childId: string, skillCode: string) {
  const rows = await prisma.saigeAnswer.findMany({
    where: { childId, skillCode, given: { not: null } },
    orderBy: { createdAt: "asc" },
  });
  const attempts: MasteryAttempt[] = rows.map((row) => ({
    correct: Boolean(row.correct),
    level: row.level as MasteryAttempt["level"],
    hintsUsed: row.hintsUsed,
    themed: row.themed,
    sessionId: row.sessionId,
    at: row.createdAt.toISOString(),
  }));
  const decision = masteryDecision(attempts, new Date());
  const existing = await prisma.saigeProgress.findUnique({ where: { childId_skillCode: { childId, skillCode } } });
  const wasMastered = existing?.state === "MASTERED";
  await prisma.saigeProgress.upsert({
    where: { childId_skillCode: { childId, skillCode } },
    create: {
      childId,
      skillCode,
      state: decision.status,
      criteriaMetAt: decision.criteriaMetAt ? new Date(decision.criteriaMetAt) : null,
      masteredAt: decision.status === "MASTERED" ? new Date() : null,
    },
    update: {
      state: decision.status,
      criteriaMetAt: decision.criteriaMetAt ? new Date(decision.criteriaMetAt) : existing?.criteriaMetAt,
      masteredAt: decision.status === "MASTERED" ? existing?.masteredAt ?? new Date() : existing?.masteredAt,
    },
  });
  if (decision.status === "MASTERED" && !wasMastered) {
    await prisma.saigeCollectible.upsert({
      where: { childId_skillCode: { childId, skillCode } },
      create: { childId, skillCode },
      update: {},
    });
    const review = nextReview(0, true);
    await prisma.saigeProgress.update({
      where: { childId_skillCode: { childId, skillCode } },
      data: { nextReviewAt: addDays(new Date(), review.days), reviewIndex: 0 },
    });
  }
}

async function finish(sessionId: string) {
  const session = await prisma.saigeSession.update({
    where: { id: sessionId },
    data: { status: "COMPLETE", endedAt: new Date() },
    include: { answers: true, child: true },
  });
  const answered = session.answers.filter((row) => row.given);
  const earned = await prisma.saigeCollectible.findMany({ where: { childId: session.childId } });
  const today = new Date().toISOString().slice(0, 10);
  const streak = await prisma.saigeStreak.upsert({
    where: { childId: session.childId },
    create: { childId: session.childId, current: 1, best: 1, lastCountedDate: today },
    update: {},
  });
  if (streak.lastCountedDate !== today) {
    const current = streak.current + 1;
    await prisma.saigeStreak.update({
      where: { childId: session.childId },
      data: { current, best: Math.max(streak.best, current), lastCountedDate: today },
    });
  }
  if (session.kind === "DIAGNOSTIC" && session.child.startingMastered == null) {
    const mastered = await prisma.saigeProgress.findMany({
      where: { childId: session.childId, state: "MASTERED" },
    });
    const count = mastered.filter((row) => BENCHMARK_BY_CODE.get(row.skillCode)?.grade === session.child.grade).length;
    await prisma.child.update({ where: { id: session.childId }, data: { startingMastered: count } });
  }
  return {
    mode: "done" as const,
    nickname: session.child.nickname,
    minutes: session.plannedMinutes,
    correct: answered.filter((row) => row.correct).length,
    answered: answered.length,
    earned: earned.map((item) => item.skillCode),
    kind: session.kind,
  };
}
