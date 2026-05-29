import express from 'express';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { getAllUsers, suspendUser, getAllBlogs, featureBlog } from '../controllers/adminController.js';

const router = express.Router();

// middleware to check admin role
const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  return next();
};

router.get('/users', requireAuth, requireAdmin, getAllUsers);
router.patch('/users/:id/suspend', requireAuth, requireAdmin, suspendUser);
router.get('/blogs', requireAuth, requireAdmin, getAllBlogs);
router.patch('/blogs/:id/feature', requireAuth, requireAdmin, featureBlog);

export default router;
