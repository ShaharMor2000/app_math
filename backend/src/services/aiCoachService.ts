import type { Difficulty, Language, MistakeType } from '../models/types.js';
import type { QuestionDocument } from '../models/Question.js';

interface AnalyzeMistakeInput {
  question: QuestionDocument;
  submittedAnswer: string;
}

export class AiCoachService {
  buildDiagnosticQuestions(grade: number, language: Language) {
    const questions = [
      {
        topic: 'linear-equations',
        difficulty: 'easy',
        prompt: {
          he: 'פתרו: 2x + 5 = 17',
          en: 'Solve: 2x + 5 = 17'
        },
        answer: '6'
      },
      {
        topic: 'geometry',
        difficulty: 'medium',
        prompt: {
          he: 'שטח מלבן הוא 48 סמ"ר ואורכו 8 ס"מ. מה רוחבו?',
          en: 'A rectangle area is 48 cm2 and its length is 8 cm. What is its width?'
        },
        answer: '6'
      },
      {
        topic: 'functions',
        difficulty: 'medium',
        prompt: {
          he: 'אם f(x)=3x-2, חשבו את f(5).',
          en: 'If f(x)=3x-2, calculate f(5).'
        },
        answer: '13'
      },
      {
        topic: 'percentages',
        difficulty: 'hard',
        prompt: {
          he: 'מחיר עלה ב-20% ואז ירד ב-20%. האם המחיר חזר למקור?',
          en: 'A price rose by 20% and then fell by 20%. Did it return to the original price?'
        },
        answer: language === 'he' ? 'לא' : 'no'
      },
      {
        topic: 'zionist-word-problems',
        difficulty: grade >= 9 ? 'hard' : 'medium',
        prompt: {
          he: 'באתגר חדשנות ישראלית, 4 קבוצות בנו 3 דגמים כל אחת ועוד 5 דגמים משותפים. כמה דגמים נבנו?',
          en: 'In an Israeli innovation challenge, 4 teams built 3 prototypes each plus 5 shared prototypes. How many prototypes were built?'
        },
        answer: '17'
      }
    ] as const;

    return questions;
  }

  analyzeMistake({ question, submittedAnswer }: AnalyzeMistakeInput): {
    isCorrect: boolean;
    type: MistakeType;
    explanation: { he: string; en: string };
    remediation: { he: string; en: string };
  } {
    const normalizedExpected = question.answer.trim().toLowerCase();
    const normalizedSubmitted = submittedAnswer.trim().toLowerCase();
    const isCorrect = normalizedExpected === normalizedSubmitted;

    if (isCorrect) {
      return {
        isCorrect,
        type: 'none',
        explanation: { he: 'תשובה נכונה ומדויקת.', en: 'Correct and precise answer.' },
        remediation: { he: 'אפשר להתקדם לשאלה מאתגרת יותר.', en: 'You can move to a harder question.' }
      };
    }

    const expectedNumber = Number(normalizedExpected);
    const submittedNumber = Number(normalizedSubmitted);
    const type: MistakeType =
      Number.isFinite(expectedNumber) && Number.isFinite(submittedNumber) && Math.abs(expectedNumber - submittedNumber) <= 2
        ? 'technical'
        : 'conceptual';

    return {
      isCorrect,
      type,
      explanation:
        type === 'technical'
          ? { he: 'נראה שהדרך נכונה, אך נפלה טעות חישוב קטנה.', en: 'The method looks close, but there is a small calculation error.' }
          : { he: 'נראה שיש חוסר הבנה ברעיון המרכזי של הנושא.', en: 'This looks like a conceptual misunderstanding of the topic.' },
      remediation:
        type === 'technical'
          ? { he: 'בדקו שוב את פעולת החיבור, החיסור או הכפל האחרונה.', en: 'Recheck the last addition, subtraction, or multiplication step.' }
          : { he: 'מומלץ לחזור לדוגמה פתורה ואז לתרגל שאלה בסיסית יותר.', en: 'Review a solved example, then practice an easier question.' }
    };
  }

  nextDifficulty(correctStreak: number, current: Difficulty): Difficulty {
    if (correctStreak >= 3 && current === 'easy') return 'medium';
    if (correctStreak >= 3 && current === 'medium') return 'hard';
    return current;
  }

  coachReply(message: string, language: Language) {
    const text = message.toLowerCase();
    if (text.includes('hint') || text.includes('רמז')) {
      return {
        role: 'assistant',
        content:
          language === 'he'
            ? 'רמז: כתבו קודם מה ידוע ומה צריך למצוא. אחר כך בחרו פעולה אחת שמקרבת אתכם לנעלם.'
            : 'Hint: First write what is known and what you need to find. Then choose one operation that gets you closer to the unknown.'
      };
    }

    return {
      role: 'assistant',
      content:
        language === 'he'
          ? 'אני כאן כדי לפרק את התרגיל לצעדים קצרים. נתחיל מהרעיון המרכזי, ואז נבדוק יחד את החישוב.'
          : 'I can break the exercise into short steps. Let us start with the core idea, then check the calculation together.'
    };
  }
}

export const aiCoachService = new AiCoachService();
