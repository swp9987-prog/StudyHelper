export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayKey(): string {
  return formatDateKey(new Date());
}

export function getDefaultTargetDate(): string {
  const now = new Date();
  const year = now.getMonth() >= 2 ? now.getFullYear() + 1 : now.getFullYear();
  return `${year}-03-02`;
}

export function getDaysRemaining(targetDateStr: string): number {
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const [y, m, d] = targetDateStr.split('-').map(Number);
  if (!y || !m || !d) return 0;
  const target = new Date(y, m - 1, d);
  const diffMs = target.getTime() - startOfToday.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function computeStreak(activityLog: Record<string, number>): number {
  const today = new Date();
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = formatDateKey(cursor);

  // If today has 0 activity so far, check starting from yesterday so active streak stays visible
  if (!activityLog[todayKey]) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (true) {
    const key = formatDateKey(cursor);
    if ((activityLog[key] ?? 0) > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export interface HeatmapCell {
  date: string;
  count: number;
  dayOfWeek: number;
  isToday: boolean;
}

export function buildHeatmapWeeks(
  activityLog: Record<string, number>,
  weeks = 12
): HeatmapCell[][] {
  const today = new Date();
  const todayNormalized = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = formatDateKey(todayNormalized);

  // Align end to Saturday of current week
  const end = new Date(todayNormalized);
  end.setDate(end.getDate() + (6 - end.getDay()));

  const totalDays = weeks * 7;
  const start = new Date(end);
  start.setDate(end.getDate() - (totalDays - 1));

  const grid: HeatmapCell[][] = [];
  const cursor = new Date(start);

  for (let w = 0; w < weeks; w++) {
    const col: HeatmapCell[] = [];
    for (let d = 0; d < 7; d++) {
      const key = formatDateKey(cursor);
      col.push({
        date: key,
        count: activityLog[key] ?? 0,
        dayOfWeek: d,
        isToday: key === todayKey,
      });
      cursor.setDate(cursor.getDate() + 1);
    }
    grid.push(col);
  }

  return grid;
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}분`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}시간` : `${h}시간 ${m}분`;
}
