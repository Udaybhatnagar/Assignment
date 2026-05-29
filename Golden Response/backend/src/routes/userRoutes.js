import express from 'express';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { getProfile, updateProfile } from '../controllers/userController.js';
import { uploadSingle } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.get('/me', requireAuth, getProfile);
router.patch('/me', requireAuth, (req, res, next) => uploadSingle(req, res, (err) => err ? next(err) : next()), updateProfile);

export default router;
