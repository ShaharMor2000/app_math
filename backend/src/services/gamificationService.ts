import { League, PointsLedger } from '../models/Gamification.js';
import { Student } from '../models/Student.js';

export async function awardPoints(studentId: string, points: number, reason: string, metadata?: unknown) {
  const student = await Student.findById(studentId);
  if (!student) throw new Error('Student not found');

  student.totalPoints += points;
  student.weeklyPoints += points;
  student.streakDays = Math.max(student.streakDays, 1);

  const nextLeague = await League.findOne({ minWeeklyPoints: { $lte: student.weeklyPoints } }).sort({ minWeeklyPoints: -1 });
  if (nextLeague?.key) {
    student.league = nextLeague.key;
  }

  await student.save();
  await PointsLedger.create({ studentId, points, reason, metadata });
  return student;
}
