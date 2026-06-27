import { Router } from 'express';
import { cancelOrder } from '../controllers/cancellation.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.use(authMiddleware);

router.post('/:id/cancel', cancelOrder);

export default router;