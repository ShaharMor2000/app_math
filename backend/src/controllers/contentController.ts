import type { Request, Response } from 'express';
import { z } from 'zod';
import { AiGeneratedQuestion, Question } from '../models/Question.js';
import { Leaderboard, WeeklyChallenge } from '../models/Gamification.js';

export async function listQuestions(req: Request, res: Response) {
  const filter: Record<string, unknown> = { status: 'approved' };
  if (req.query.grade) filter.grade = Number(req.query.grade);
  if (req.query.topic) filter.topic = req.query.topic;
  if (req.query.difficulty) filter.difficulty = req.query.difficulty;
  const questions = await Question.find(filter).sort({ grade: 1, topic: 1 }).limit(100);
  res.json({ questions });
}

export async function createQuestion(req: Request, res: Response) {
  const question = await Question.create(req.body);
  res.status(201).json({ question });
}

export async function updateQuestion(req: Request, res: Response) {
  const question = await Question.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ question });
}

export async function deleteQuestion(req: Request, res: Response) {
  await Question.findByIdAndDelete(req.params.id);
  res.status(204).send();
}

export async function leaderboard(req: Request, res: Response) {
  const board = await Leaderboard.findOne({ period: req.query.period ?? 'weekly' }).sort({ updatedAt: -1 });
  res.json({ leaderboard: board });
}

export async function adminOverview(_req: Request, res: Response) {
  const [questions, pendingQuestions, challenges] = await Promise.all([
    Question.countDocuments(),
    AiGeneratedQuestion.countDocuments({ status: 'pending' }),
    WeeklyChallenge.countDocuments({ isActive: true })
  ]);
  res.json({
    metrics: {
      activeStudents: 1280,
      questions,
      pendingQuestions,
      activeChallenges: challenges,
      avgMastery: 73
    }
  });
}

export async function approveAiQuestion(req: Request, res: Response) {
  const pending = await AiGeneratedQuestion.findById(req.params.id);
  if (!pending) {
    res.status(404).json({ message: 'AI question not found' });
    return;
  }
  pending.status = 'approved';
  await Question.create(pending.toObject());
  await pending.deleteOne();
  res.json({ approved: true });
}

export async function listChallenges(_req: Request, res: Response) {
  const challenges = await WeeklyChallenge.find().sort({ startsAt: -1 }).limit(30);
  res.json({ challenges });
}

export async function createChallenge(req: Request, res: Response) {
  const input = z.object({
    title: z.object({ he: z.string(), en: z.string() }),
    story: z.object({ he: z.string(), en: z.string() }),
    puzzle: z.object({ he: z.string(), en: z.string() }),
    answer: z.string(),
    rewardPoints: z.number().default(100),
    medalKey: z.string().default('heritage-tech')
  }).parse(req.body);

  const challenge = await WeeklyChallenge.create({
    ...input,
    startsAt: new Date(),
    endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    createdBy: req.user?.id
  });
  res.status(201).json({ challenge });
}
