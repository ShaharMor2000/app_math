import mongoose, { Schema } from 'mongoose';
import type { Difficulty, LocalizedText } from './types.js';

export interface QuestionDocument extends mongoose.Document {
  grade: 7 | 8 | 9 | 10;
  topic: string;
  difficulty: Difficulty;
  skillType: string;
  prompt: LocalizedText;
  answer: string;
  explanation: LocalizedText;
  commonMistakes: LocalizedText[];
  tags: string[];
  source: 'manual' | 'ai' | 'seed';
  status: 'approved' | 'pending' | 'rejected';
  successRate: number;
}

const localizedTextSchema = new Schema(
  {
    he: { type: String, required: true },
    en: { type: String, required: true }
  },
  { _id: false }
);

const questionSchema = new Schema<QuestionDocument>(
  {
    grade: { type: Number, enum: [7, 8, 9, 10], required: true },
    topic: { type: String, required: true, index: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
    skillType: { type: String, required: true },
    prompt: { type: localizedTextSchema, required: true },
    answer: { type: String, required: true },
    explanation: { type: localizedTextSchema, required: true },
    commonMistakes: [localizedTextSchema],
    tags: [{ type: String, index: true }],
    source: { type: String, enum: ['manual', 'ai', 'seed'], default: 'manual' },
    status: { type: String, enum: ['approved', 'pending', 'rejected'], default: 'approved' },
    successRate: { type: Number, min: 0, max: 100, default: 0 }
  },
  { timestamps: true }
);

export const Question = mongoose.model<QuestionDocument>('Question', questionSchema);
export const AiGeneratedQuestion = mongoose.model<QuestionDocument>('AiGeneratedQuestion', questionSchema, 'aiGeneratedQuestions');
