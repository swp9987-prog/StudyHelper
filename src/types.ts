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

export type ResourceType = 'doc' | 'video' | 'interactive' | 'practice' | 'book';

export interface StudyResource {
  label: string;
  url: string;
  type: ResourceType;
}

export interface StudyQuiz {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface AnnotatedCodeExample {
  title: string;
  language: string;
  code: string;
  walkthrough: string[];
}

export interface TopicStudyGuide {
  summary: string;
  sections: LessonSection[];
  comparisonTable?: ComparisonTable;
  workedExamples: WorkedExample[];
  codeExample?: AnnotatedCodeExample;
  pitfalls: string[];
  practiceTask: string;
  practiceHint?: string;
  practiceSolution?: string;
  quizzes: StudyQuiz[];
  resources: StudyResource[];
}

export interface AppState {
  version: 1 | 2;
  targetDate: string; // YYYY-MM-DD
  dailyGoal: number;
  theme: 'light' | 'dark';
  subjects: Subject[];
  dailyTasks: DailyTask[];
  activityLog: Record<string, number>;
}
