import type { Request, Response } from 'express';
import { AiInsight, MistakeAnalysis, StudentAnswer } from '../models/Learning.js';
import { Mission, WeeklyChallenge } from '../models/Gamification.js';
import { Question } from '../models/Question.js';
import { Student } from '../models/Student.js';
import { User } from '../models/User.js';
import { aiCoachService } from '../services/aiCoachService.js';
import { awardPoints } from '../services/gamificationService.js';

async function getStudentFromRequest(userId?: string) {
  const student = await Student.findOne({ userId });
  if (!student) throw new Error('Student profile not found');
  return student;
}

export async function startDiagnostic(req: Request, res: Response) {
  const student = await getStudentFromRequest(req.user?.id);
  const user = await User.findById(req.user?.id);
  res.json({ questions: aiCoachService.buildDiagnosticQuestions(student.grade, user?.language ?? 'he') });
}

export async function answerDiagnostic(req: Request, res: Response) {
  const student = await getStudentFromRequest(req.user?.id);
  const answers: { isCorrect?: boolean }[] = Array.isArray(req.body.answers) ? req.body.answers : [];
  const correct = answers.filter((answer) => answer.isCorrect).length;

  student.currentLevel = correct >= 4 ? 4 : correct >= 2 ? 2 : 1;
  student.firstLoginCompleted = true;
  student.weaknesses = correct >= 4 ? ['percentages'] : ['functions', 'geometry'];
  student.strengths = correct >= 3 ? ['linear-equations'] : ['arithmetic'];
  await student.save();

  await AiInsight.create({
    studentId: student._id,
    category: 'diagnostic',
    message: {
      he: `האבחון הסתיים. רמת פתיחה מומלצת: ${student.currentLevel}.`,
      en: `Diagnostic complete. Recommended starting level: ${student.currentLevel}.`
    },
    priority: 'high'
  });

  res.json({ student });
}

export async function dashboard(req: Request, res: Response) {
  const student = await getStudentFromRequest(req.user?.id);
  const user = await User.findById(req.user?.id).select('name language');
  const [missions, challenge, insights, mistakes] = await Promise.all([
    Mission.find({ isActive: true }).limit(3),
    WeeklyChallenge.findOne({ isActive: true }).sort({ startsAt: -1 }),
    AiInsight.find({ studentId: student._id }).sort({ createdAt: -1 }).limit(3),
    MistakeAnalysis.find({ studentId: student._id }).sort({ createdAt: -1 }).limit(4)
  ]);

  res.json({
    user,
    student,
    missions,
    challenge,
    insights,
    mistakes,
    chart: [18, 35, 33, 52, 64, 78, 88],
    recommendedLesson: {
      topic: student.weaknesses[0] ?? 'linear-equations',
      title: { he: 'משוואות עם נעלם אחד', en: 'Equations with one unknown' }
    }
  });
}

export async function nextPracticeQuestion(req: Request, res: Response) {
  const student = await getStudentFromRequest(req.user?.id);
  const question = await Question.findOne({
    grade: student.grade,
    topic: { $in: student.weaknesses.length ? student.weaknesses : ['linear-equations', 'geometry'] },
    status: 'approved'
  }).sort({ difficulty: 1 });

  res.json({ question });
}

export async function submitPracticeAnswer(req: Request, res: Response) {
  const student = await getStudentFromRequest(req.user?.id);
  const question = await Question.findById(req.body.questionId);
  if (!question) {
    res.status(404).json({ message: 'Question not found' });
    return;
  }

  const analysis = aiCoachService.analyzeMistake({ question, submittedAnswer: String(req.body.answer ?? '') });
  const pointsAwarded = analysis.isCorrect ? (question.difficulty === 'hard' ? 30 : question.difficulty === 'medium' ? 20 : 10) : 0;

  await StudentAnswer.create({
    studentId: student._id,
    questionId: question._id,
    answer: req.body.answer,
    isCorrect: analysis.isCorrect,
    pointsAwarded,
    mistakeType: analysis.type
  });

  if (!analysis.isCorrect) {
    await MistakeAnalysis.create({
      studentId: student._id,
      questionId: question._id,
      topic: question.topic,
      type: analysis.type,
      explanation: analysis.explanation,
      remediation: analysis.remediation
    });
  }

  if (pointsAwarded) await awardPoints(student.id, pointsAwarded, 'practice_correct', { questionId: question.id });

  res.json({ ...analysis, pointsAwarded });
}

export async function coachMessage(req: Request, res: Response) {
  const user = await User.findById(req.user?.id);
  const reply = aiCoachService.coachReply(String(req.body.message ?? ''), user?.language ?? 'he');
  res.json({ reply });
}
