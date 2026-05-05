export type Language = 'he' | 'en';
export type Role = 'student' | 'admin';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface LocalizedText {
  he: string;
  en: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  language: Language;
}

export interface Student {
  grade: 7 | 8 | 9 | 10;
  currentLevel: number;
  league: string;
  totalPoints: number;
  weeklyPoints: number;
  streakDays: number;
  strengths: string[];
  weaknesses: string[];
  mastery: { topic: string; score: number }[];
}

export interface Question {
  _id: string;
  grade: number;
  topic: string;
  difficulty: Difficulty;
  skillType: string;
  prompt: LocalizedText;
  answer?: string;
  explanation: LocalizedText;
  commonMistakes: LocalizedText[];
  tags: string[];
  successRate: number;
}
