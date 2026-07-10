import { Router } from 'express';
import aiRoutes from './aiRoutes';
import emailRoutes from './emailRoutes';

const router = Router();

router.use('/ai', aiRoutes);
router.use('/send-email', emailRoutes);

export default router;
