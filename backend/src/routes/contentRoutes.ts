import { Router } from 'express';
import {
  adminOverview,
  approveAiQuestion,
  createChallenge,
  createQuestion,
  deleteQuestion,
  leaderboard,
  listChallenges,
  listQuestions,
  updateQuestion
} from '../controllers/contentController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

export const contentRoutes = Router();

contentRoutes.get('/questions', requireAuth, listQuestions);
contentRoutes.get('/leaderboard', requireAuth, leaderboard);

contentRoutes.use('/admin', requireAuth, requireRole('admin'));
contentRoutes.get('/admin/overview', adminOverview);
contentRoutes.get('/admin/questions', listQuestions);
contentRoutes.post('/admin/questions', createQuestion);
contentRoutes.patch('/admin/questions/:id', updateQuestion);
contentRoutes.delete('/admin/questions/:id', deleteQuestion);
contentRoutes.patch('/admin/ai-questions/:id/approve', approveAiQuestion);
contentRoutes.get('/admin/challenges', listChallenges);
contentRoutes.post('/admin/challenges', createChallenge);
