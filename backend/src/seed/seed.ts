import bcrypt from 'bcryptjs';
import { connectDatabase } from '../config/db.js';
import { Admin } from '../models/Admin.js';
import { League, Leaderboard, Medal, Mission, WeeklyChallenge } from '../models/Gamification.js';
import { Question } from '../models/Question.js';
import { Student } from '../models/Student.js';
import { User } from '../models/User.js';

async function seed() {
  await connectDatabase();
  await Promise.all([
    User.deleteMany({}),
    Student.deleteMany({}),
    Admin.deleteMany({}),
    Question.deleteMany({}),
    Mission.deleteMany({}),
    WeeklyChallenge.deleteMany({}),
    Medal.deleteMany({}),
    League.deleteMany({}),
    Leaderboard.deleteMany({})
  ]);

  const passwordHash = await bcrypt.hash('Password123', 12);
  const [studentUser, adminUser] = await User.create([
    { name: 'נועם לוי', email: 'student@mathcoach.local', passwordHash, role: 'student', language: 'he' },
    { name: 'Admin', email: 'admin@mathcoach.local', passwordHash, role: 'admin', language: 'en' }
  ]);

  const student = await Student.create({
    userId: studentUser._id,
    grade: 8,
    currentLevel: 3,
    league: 'leaders',
    totalPoints: 12450,
    weeklyPoints: 1480,
    streakDays: 7,
    firstLoginCompleted: true,
    strengths: ['geometry', 'linear-equations'],
    weaknesses: ['functions', 'statistics'],
    mastery: [
      { topic: 'linear-equations', score: 65 },
      { topic: 'functions', score: 40 },
      { topic: 'geometry', score: 80 },
      { topic: 'statistics', score: 30 }
    ]
  });
  await Admin.create({ userId: adminUser._id, permissions: ['manage_users', 'manage_content', 'view_analytics'] });

  await Question.create([
    {
      grade: 8,
      topic: 'linear-equations',
      difficulty: 'medium',
      skillType: 'algebraic-manipulation',
      prompt: { he: 'פתרו עבור x: 2(3x - 4) + 5 = 3(x + 7)', en: 'Solve for x: 2(3x - 4) + 5 = 3(x + 7)' },
      answer: '8',
      explanation: { he: 'פותחים סוגריים, מאחדים איברים ומבודדים את x.', en: 'Expand parentheses, combine like terms, and isolate x.' },
      commonMistakes: [
        { he: 'שוכחים להכפיל את כל האיברים בסוגריים.', en: 'Forgetting to multiply every term in the parentheses.' }
      ],
      tags: ['equations', 'grade-8', 'practice'],
      source: 'seed',
      successRate: 68
    },
    {
      grade: 9,
      topic: 'zionist-word-problems',
      difficulty: 'hard',
      skillType: 'systems-thinking',
      prompt: {
        he: 'במרכז חדשנות ישראלי נבנו רחפנים בשתי מעבדות. במעבדה א נבנו פי 2 ממעבדה ב, וביחד 36. כמה נבנו בכל מעבדה?',
        en: 'In an Israeli innovation center, two labs built drones. Lab A built twice as many as Lab B, 36 total. How many did each lab build?'
      },
      answer: '24,12',
      explanation: { he: 'נסמן את מעבדה ב ב-x, לכן מעבדה א היא 2x. מתקבל 3x=36.', en: 'Let Lab B be x, so Lab A is 2x. Then 3x=36.' },
      commonMistakes: [{ he: 'מחלקים ב-2 במקום ב-3.', en: 'Dividing by 2 instead of 3.' }],
      tags: ['israeli-innovation', 'systems', 'challenge'],
      source: 'seed',
      successRate: 52
    }
  ]);

  await Mission.create([
    { title: { he: 'פתרו 10 תרגילים', en: 'Solve 10 exercises' }, description: { he: 'השלימו אימון יומי קצר.', en: 'Complete a short daily session.' }, type: 'daily', target: 10, rewardPoints: 100 },
    { title: { he: 'תרגלו 15 דקות', en: 'Practice 15 minutes' }, description: { he: 'בנו רצף למידה.', en: 'Build a learning streak.' }, type: 'daily', target: 15, rewardPoints: 80 },
    { title: { he: 'קבלו עזרה מה-AI', en: 'Ask the AI coach' }, description: { he: 'בקשו רמז או הסבר.', en: 'Ask for a hint or explanation.' }, type: 'daily', target: 1, rewardPoints: 40 }
  ]);

  await League.create([
    { key: 'pioneers', title: { he: 'חלוצים', en: 'Pioneers' }, minWeeklyPoints: 0, color: '#7C4DFF' },
    { key: 'builders', title: { he: 'בונים', en: 'Builders' }, minWeeklyPoints: 500, color: '#0091EA' },
    { key: 'leaders', title: { he: 'מנהיגים', en: 'Leaders' }, minWeeklyPoints: 1200, color: '#00BFA5' },
    { key: 'champions', title: { he: 'מצטיינים', en: 'Champions' }, minWeeklyPoints: 2500, color: '#FF8F00' }
  ]);

  await Medal.create([
    { key: 'heritage-tech', title: { he: 'מורשת וטכנולוגיה', en: 'Heritage & Technology' }, description: { he: 'השלמת אתגר שבועי.', en: 'Completed a weekly challenge.' }, icon: 'military_tech', threshold: 1 }
  ]);

  await WeeklyChallenge.create({
    title: { he: 'מורשת וטכנולוגיה', en: 'Heritage & Technology' },
    story: {
      he: 'צוות תלמידים מתכנן מסלול חיישנים סביב אתר מורשת כדי למדוד עומסי מבקרים בצורה חכמה.',
      en: 'A student team plans a sensor route around a heritage site to measure visitor flow intelligently.'
    },
    puzzle: {
      he: 'המסלול כולל 4 אזורים. בכל אזור 12 חיישנים ועוד 8 חיישני גיבוי. כמה חיישנים בסך הכל?',
      en: 'The route has 4 zones. Each zone has 12 sensors plus 8 backup sensors. How many sensors total?'
    },
    answer: '56',
    rewardPoints: 250,
    medalKey: 'heritage-tech',
    startsAt: new Date(),
    endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    createdBy: adminUser._id
  });

  await Leaderboard.create({
    period: 'weekly',
    entries: [
      { studentId: student._id, name: 'אורי דניאל', points: 17850, badges: ['champions'] },
      { studentId: student._id, name: 'נועה כהן', points: 15200, badges: ['leaders'] },
      { studentId: student._id, name: 'רועי שמעון', points: 14300, badges: ['leaders'] },
      { studentId: student._id, name: 'נועם לוי', points: 12450, badges: ['heritage-tech'] }
    ]
  });

  console.log('Seed complete. student@mathcoach.local / Password123, admin@mathcoach.local / Password123');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
