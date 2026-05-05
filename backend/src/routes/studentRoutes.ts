import { Router } from 'express';
import { coachMessage, dashboard, nextPracticeQuestion, startDiagnostic, answerDiagnostic, submitPracticeAnswer } from '../controllers/studentController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

export const studentRoutes = Router();

studentRoutes.use(requireAuth, requireRole('student'));
studentRoutes.post('/diagnostic/start', startDiagnostic);
studentRoutes.post('/diagnostic/answer', answerDiagnostic);
studentRoutes.get('/student/dashboard', dashboard);
studentRoutes.get('/practice/next', nextPracticeQuestion);
studentRoutes.post('/practice/answer', submitPracticeAnswer);
studentRoutes.post('/coach/message', coachMessage);
