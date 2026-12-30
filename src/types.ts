export type TopicStatus = 'todo' | 'review' | 'done';

export type TrackId = 'year2' | 'year3' | 'custom';

export type SubjectCategory = 'CS' | 'Math' | 'General';

export interface Topic {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  status: TopicStatus;
  notes: string;
  resourceUrl?: string;
  resourceLabel?: string;
  completedAt?: string;
}

export interface Subject {
  id: string;
  name: string;
  track: TrackId;
  category: SubjectCategory;
  color: string;
  description: string;
  topics: Topic[];
}

export interface DailyTask {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  completed: boolean;
  subjectId?: string;
  topicId?: string;
  subjectName?: string;
  subjectColor?: string;
  estimatedMinutes?: number;
}

export interface AppState {
  version: 1;
  targetDate: string; // YYYY-MM-DD
  dailyGoal: number;
  theme: 'light' | 'dark';
  subjects: Subject[];
  dailyTasks: DailyTask[];
  activityLog: Record<string, number>;
}
