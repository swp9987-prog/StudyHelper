import { AppState } from '../types';
import { createInitialState } from '../data/presets';

const STORAGE_KEY = 'study-helper-state-v1';
const LEGACY_STORAGE_KEY = 'return-ready-state-v1';

export function loadState(): AppState {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ??
      localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.subjects)) {
      return createInitialState();
    }
    const base = createInitialState();
    return {
      version: 1,
      targetDate: typeof parsed.targetDate === 'string' ? parsed.targetDate : base.targetDate,
      dailyGoal: typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0 ? parsed.dailyGoal : base.dailyGoal,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      subjects: parsed.subjects,
      dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : [],
      activityLog: parsed.activityLog && typeof parsed.activityLog === 'object' ? parsed.activityLog : {},
    };
  } catch {
    return createInitialState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function exportStateJson(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `study-helper-backup-${today}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedState(rawText: string): AppState | null {
  try {
    const parsed = JSON.parse(rawText) as Partial<AppState>;
    if (!parsed || !Array.isArray(parsed.subjects)) return null;
    const base = createInitialState();
    return {
      version: 1,
      targetDate: typeof parsed.targetDate === 'string' ? parsed.targetDate : base.targetDate,
      dailyGoal: typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0 ? parsed.dailyGoal : base.dailyGoal,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      subjects: parsed.subjects,
      dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : [],
      activityLog: parsed.activityLog && typeof parsed.activityLog === 'object' ? parsed.activityLog : {},
    };
  } catch {
    return null;
  }
}
