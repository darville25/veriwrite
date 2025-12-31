
export enum AppStatus {
  LANDING = 'LANDING',
  REGISTERED = 'REGISTERED',
  PAYMENT_PENDING = 'PAYMENT_PENDING',
  TRAINING = 'TRAINING',
  EVALUATION = 'EVALUATION',
  VERIFIED = 'VERIFIED'
}

export interface User {
  name: string;
  email: string;
  status: AppStatus;
  progress: number; // 0 to 100
  completedLessons: string[];
}

export interface Lesson {
  id: string;
  week: 1 | 2;
  title: string;
  description: string;
  duration: string;
  isUnlocked: boolean;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  niche: string;
  budget: string;
  wordCount: string;
  deadline: string;
  description: string;
  postedAt: string;
}

export interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  isMe: boolean;
}
