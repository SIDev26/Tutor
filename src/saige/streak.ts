const WEEKDAYS = [1, 2, 3, 4, 5];

export function isPlannedDay(date: Date, practiceDays = WEEKDAYS): boolean {
  return practiceDays.includes(date.getUTCDay() === 0 ? 7 : date.getUTCDay());
}

export function countStreak(input: {
  completedDates: string[];
  plannedDays?: number[];
  freezes: number;
  today: string;
}): { current: number; freezesLeft: number; ended: boolean } {
  const planned = input.plannedDays ?? WEEKDAYS;
  const done = new Set(input.completedDates);
  let freezes = input.freezes;
  let current = 0;
  const cursor = new Date(`${input.today}T12:00:00Z`);
  if (!done.has(input.today)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  for (let i = 0; i < 60; i += 1) {
    const key = cursor.toISOString().slice(0, 10);
    const weekday = cursor.getUTCDay() === 0 ? 7 : cursor.getUTCDay();
    if (planned.includes(weekday)) {
      if (done.has(key)) current += 1;
      else if (freezes > 0) freezes -= 1;
      else return { current, freezesLeft: freezes, ended: current > 0 };
    }
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return { current, freezesLeft: freezes, ended: false };
}
