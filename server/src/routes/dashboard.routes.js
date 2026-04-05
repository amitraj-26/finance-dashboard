import express from 'express';
import {
  summary,
  trends
} from '../controllers/dashboard.controller.js';

import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/summary', authMiddleware, summary);
router.get('/trends', authMiddleware, trends);

export default router;