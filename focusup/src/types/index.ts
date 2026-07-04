export interface User {
  name: string;
  grade: string;
  studentType: string;
  onboarded: boolean;
  dailyGoalMinutes: number;
  studyTimeToday: number;
  streak: number;
  level: number;
  points: number;
  focusScore: number;
}

export interface Exam {
  id: string;
  subject: string;
  date: string;
  daysLeft: number;
  icon: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  subject: string;
  duration: number;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
}

export interface DayProgress {
  day: string;
  minutes: number;
  goal: number;
}

export interface SubjectStat {
  subject: string;
  percent: number;
  color: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  earned: boolean;
  description: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  progress: number;
  target: number;
  points: number;
}

export interface AppState {
  user: User;
  exams: Exam[];
  tasks: Task[];
  weeklyProgress: DayProgress[];
  subjectDistribution: SubjectStat[];
  weakSubjects: string[];
  aiFeedback: string;
  badges: Badge[];
  dailyChallenges: DailyChallenge[];
  sessions: unknown[];
  blockedApps: string[];
}
