export type Language = 'he' | 'en';
export type Role = 'student' | 'admin';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type MistakeType = 'technical' | 'conceptual' | 'none';
export type LeagueKey = 'pioneers' | 'builders' | 'leaders' | 'champions';

export interface LocalizedText {
  he: string;
  en: string;
}
