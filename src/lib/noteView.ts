export function formatPracticeTime(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  if (safe < 60) return `${safe}m`;
  const hours = Math.floor(safe / 60);
  const rest = safe % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

export type NoteSkillState = "mastered" | "building" | "upnext";

export type NoteSkill = {
  title: string;
  state: NoteSkillState;
  detail: string;
  progress: number;
};

type SkillRow = {
  title: string;
  status: string;
  pMastery: number;
};

export function pickNoteSkills(skills: SkillRow[], nextTitles: string[]): NoteSkill[] {
  const mastered = skills.find((skill) => skill.status === "MASTERED");
  const building = [...skills]
    .filter((skill) => skill.status === "IN_PROGRESS")
    .sort((a, b) => b.pMastery - a.pMastery)[0];
  const namedNext = skills.find(
    (skill) =>
      skill.status !== "MASTERED" &&
      nextTitles.some((title) => title === skill.title || skill.title.startsWith(title)),
  );
  const upNext =
    namedNext && namedNext.title !== building?.title
      ? namedNext
      : skills.find((skill) => skill.status === "NOT_STARTED" && skill.title !== building?.title);

  const rows: NoteSkill[] = [];
  if (mastered) {
    rows.push({ title: mastered.title, state: "mastered", detail: "Mastered", progress: 1 });
  }
  if (building) {
    const pct = Math.round(Math.min(0.99, Math.max(0, building.pMastery)) * 100);
    rows.push({
      title: building.title,
      state: "building",
      detail: `Building · ${pct}% confidence`,
      progress: Math.min(0.92, Math.max(0.12, building.pMastery)),
    });
  }
  if (upNext) {
    rows.push({ title: upNext.title, state: "upnext", detail: "Up next", progress: 0 });
  }
  return rows.slice(0, 3);
}

export function parentInsight(input: {
  nickname: string;
  masteredTitle: string | null;
  buildingTitle: string | null;
  upNextTitle: string | null;
  fallback: string;
}): string {
  if (input.masteredTitle && input.upNextTitle) {
    return `${input.nickname} has ${input.masteredTitle} marked Mastered on this map. Next up is ${input.upNextTitle}.`;
  }
  if (input.masteredTitle) {
    return `${input.nickname} has ${input.masteredTitle} marked Mastered on this map.`;
  }
  if (input.buildingTitle) {
    return `${input.nickname} is still building ${input.buildingTitle}. Practice stays on the plan you approved, with hints written ahead of time.`;
  }
  return input.fallback;
}
