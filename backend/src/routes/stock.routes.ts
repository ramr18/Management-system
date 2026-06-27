import { Router } from 'express';
import { addStock, getStockHistory, adjustStock } from '../controllers/stock.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.use(authMiddleware);

router.post('/add', addStock);
router.post('/adjust', adjustStock);
router.get('/history', getStockHistory);

export default router;