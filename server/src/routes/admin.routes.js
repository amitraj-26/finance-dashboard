import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/role.middleware.js';
import { getAllUsersWithRecords } from '../controllers/admin.controller.js';

const router = express.Router();

// 🔒 Protect all routes
router.use(authMiddleware);

// 👑 ADMIN ONLY
router.get('/users', authorize('ADMIN'), getAllUsersWithRecords);

export default router;