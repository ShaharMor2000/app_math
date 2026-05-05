import mongoose, { Schema } from 'mongoose';

const localizedTextSchema = new Schema({ he: String, en: String }, { _id: false });

export const StudentAnswer = mongoose.model(
  'StudentAnswer',
  new Schema(
    {
      studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
      questionId: { type: Schema.Types.ObjectId, ref: 'Question', required: true },
      answer: { type: String, required: true },
      isCorrect: { type: Boolean, required: true },
      responseTimeMs: Number,
      pointsAwarded: { type: Number, default: 0 },
      mistakeType: { type: String, enum: ['technical', 'conceptual', 'none'], default: 'none' }
    },
    { timestamps: true }
  )
);

export const MistakeAnalysis = mongoose.model(
  'MistakeAnalysis',
  new Schema(
    {
      studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
      questionId: { type: Schema.Types.ObjectId, ref: 'Question', required: true },
      topic: String,
      type: { type: String, enum: ['technical', 'conceptual', 'none'], required: true },
      explanation: localizedTextSchema,
      remediation: localizedTextSchema
    },
    { timestamps: true }
  )
);

export const LearningPath = mongoose.model(
  'LearningPath',
  new Schema(
    {
      studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
      activeTopic: String,
      recommendedDifficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
      milestones: [
        {
          topic: String,
          targetMastery: Number,
          status: { type: String, enum: ['locked', 'active', 'completed'], default: 'locked' }
        }
      ]
    },
    { timestamps: true }
  )
);

export const AiInsight = mongoose.model(
  'AiInsight',
  new Schema(
    {
      studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
      category: { type: String, required: true },
      message: localizedTextSchema,
      priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
      isRead: { type: Boolean, default: false }
    },
    { timestamps: true }
  )
);
