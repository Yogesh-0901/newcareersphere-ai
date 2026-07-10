import { Router } from 'express';
import { getStatus, analyzeResume, chatMentor, generateRoadmap, generateNextQuestion, interviewFeedback } from '../controllers/aiController';

const router = Router();

router.get('/status', getStatus as any);
router.post('/analyze-resume', analyzeResume as any);
router.post('/chat-mentor', chatMentor as any);
router.post('/generate-roadmap', generateRoadmap as any);
router.post('/generate-next-question', generateNextQuestion as any);
router.post('/interview-feedback', interviewFeedback as any);

export default router;
