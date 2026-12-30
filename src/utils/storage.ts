import { AppState, Subject } from '../types';
import { createInitialState, PRESET_SUBJECTS } from '../data/presets';

const STORAGE_KEY = 'study-helper-umich-cs-v2';
const LEGACY_KEYS = ['study-helper-state-v1', 'return-ready-state-v1'];

function upgradeMath214IfNeeded(subjects: Subject[]): Subject[] {
  const freshMath = PRESET_SUBJECTS.find((s) => s.id === 'um-math214');
  if (!freshMath) return subjects;

  return subjects.map((subject) => {
    if (subject.id !== 'um-math214') return subject;
    const hasExpanded = subject.topics.some((t) => t.id === 'um-m214-10');
    if (hasExpanded) return subject;

    // Upgrade old 5-topic MATH 214 to 10-chapter beginner curriculum while keeping custom notes/topics
    const oldById = new Map(subject.topics.map((t) => [t.id, t]));
    const customTopics = subject.topics.filter((t) => !t.id.startsWith('um-m214-'));
    const upgradedTopics = freshMath.topics.map((freshTopic) => {
      const prev = oldById.get(freshTopic.id);
      if (!prev) return structuredClone(freshTopic);
      return {
        ...structuredClone(freshTopic),
        notes: prev.notes,
      };
    });
    return {
      ...subject,
      description: freshMath.description,
      topics: [...upgradedTopics, ...customTopics],
    };
  });
}

export function loadState(): AppState {
  const base = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.subjects)) {
        return {
          version: 2,
          targetDate: typeof parsed.targetDate === 'string' ? parsed.targetDate : base.targetDate,
          dailyGoal:
            typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0
              ? parsed.dailyGoal
              : base.dailyGoal,
          theme: parsed.theme === 'dark' ? 'dark' : 'light',
          subjects: upgradeMath214IfNeeded(parsed.subjects),
          dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : [],
          activityLog:
            parsed.activityLog && typeof parsed.activityLog === 'object'
              ? parsed.activityLog
              : {},
        };
      }
    }

    // Preserve user preferences (D-Day, goal, theme, streak log) when upgrading from v1 to UMich CS v2
    for (const legacyKey of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (!legacyRaw) continue;
      const legacy = JSON.parse(legacyRaw) as Partial<AppState>;
      if (legacy && typeof legacy === 'object') {
        return {
          ...base,
          targetDate: typeof legacy.targetDate === 'string' ? legacy.targetDate : base.targetDate,
          dailyGoal:
            typeof legacy.dailyGoal === 'number' && legacy.dailyGoal > 0
              ? legacy.dailyGoal
              : base.dailyGoal,
          theme: legacy.theme === 'dark' ? 'dark' : 'light',
          activityLog:
            legacy.activityLog && typeof legacy.activityLog === 'object'
              ? legacy.activityLog
              : {},
        };
      }
    }
    return base;
  } catch {
    return base;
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
      version: 2,
      targetDate: typeof parsed.targetDate === 'string' ? parsed.targetDate : base.targetDate,
      dailyGoal:
        typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0
          ? parsed.dailyGoal
          : base.dailyGoal,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      subjects: parsed.subjects,
      dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : [],
      activityLog:
        parsed.activityLog && typeof parsed.activityLog === 'object' ? parsed.activityLog : {},
    };
  } catch {
    return null;
  }
}
