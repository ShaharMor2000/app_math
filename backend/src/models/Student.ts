import mongoose, { Schema } from 'mongoose';
import type { LeagueKey } from './types.js';

const masterySchema = new Schema(
  {
    topic: { type: String, required: true },
    score: { type: Number, min: 0, max: 100, default: 0 }
  },
  { _id: false }
);

export interface StudentDocument extends mongoose.Document {
  userId: mongoose.Types.ObjectId;
  grade: 7 | 8 | 9 | 10;
  currentLevel: number;
  league: LeagueKey;
  totalPoints: number;
  weeklyPoints: number;
  streakDays: number;
  firstLoginCompleted: boolean;
  strengths: string[];
  weaknesses: string[];
  mastery: { topic: string; score: number }[];
}

const studentSchema = new Schema<StudentDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    grade: { type: Number, enum: [7, 8, 9, 10], required: true },
    currentLevel: { type: Number, default: 1 },
    league: { type: String, enum: ['pioneers', 'builders', 'leaders', 'champions'], default: 'pioneers' },
    totalPoints: { type: Number, default: 0 },
    weeklyPoints: { type: Number, default: 0 },
    streakDays: { type: Number, default: 0 },
    firstLoginCompleted: { type: Boolean, default: false },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    mastery: [masterySchema]
  },
  { timestamps: true }
);

export const Student = mongoose.model<StudentDocument>('Student', studentSchema);
