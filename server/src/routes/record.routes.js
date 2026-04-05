import express from 'express';
import { authorize } from '../middleware/role.middleware.js';
import {
  create,
  getAll,
  update,
  remove
} from '../controllers/record.controller.js';

import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(authMiddleware);

// CREATE → ANALYST + ADMIN
router.post('/', authorize('ANALYST', 'ADMIN'), create);

// GET → ALL ROLES
router.get('/', authorize('VIEWER', 'ANALYST', 'ADMIN'), getAll);

// UPDATE → ANALYST + ADMIN
router.put('/:id', authorize('ANALYST', 'ADMIN'), update);

// DELETE → ADMIN ONLY
router.delete('/:id', authorize('ADMIN'), remove);

export default router;