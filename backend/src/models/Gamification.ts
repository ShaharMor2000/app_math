import mongoose, { Schema } from 'mongoose';

const localizedTextSchema = new Schema({ he: String, en: String }, { _id: false });

export const Mission = mongoose.model(
  'Mission',
  new Schema(
    {
      title: localizedTextSchema,
      description: localizedTextSchema,
      type: { type: String, enum: ['daily', 'weekly'], required: true },
      target: Number,
      rewardPoints: Number,
      isActive: { type: Boolean, default: true }
    },
    { timestamps: true }
  )
);

export const WeeklyChallenge = mongoose.model(
  'WeeklyChallenge',
  new Schema(
    {
      title: localizedTextSchema,
      story: localizedTextSchema,
      puzzle: localizedTextSchema,
      answer: String,
      rewardPoints: Number,
      medalKey: String,
      startsAt: Date,
      endsAt: Date,
      isActive: { type: Boolean, default: true },
      createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
    },
    { timestamps: true }
  )
);

export const PointsLedger = mongoose.model(
  'PointsLedger',
  new Schema(
    {
      studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
      reason: String,
      points: Number,
      metadata: Schema.Types.Mixed
    },
    { timestamps: true }
  )
);

export const Medal = mongoose.model(
  'Medal',
  new Schema(
    {
      key: { type: String, unique: true },
      title: localizedTextSchema,
      description: localizedTextSchema,
      icon: String,
      threshold: Number
    },
    { timestamps: true }
  )
);

export const League = mongoose.model(
  'League',
  new Schema(
    {
      key: { type: String, enum: ['pioneers', 'builders', 'leaders', 'champions'], unique: true },
      title: localizedTextSchema,
      minWeeklyPoints: Number,
      color: String
    },
    { timestamps: true }
  )
);

export const Leaderboard = mongoose.model(
  'Leaderboard',
  new Schema(
    {
      period: { type: String, enum: ['weekly', 'allTime'], required: true },
      grade: Number,
      league: String,
      entries: [
        {
          studentId: { type: Schema.Types.ObjectId, ref: 'Student' },
          name: String,
          points: Number,
          badges: [String]
        }
      ]
    },
    { timestamps: true }
  )
);
