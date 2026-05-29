import express from 'express';
import { createBlog, listBlogs, getBlog } from '../controllers/blogController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', listBlogs);
router.post('/', requireAuth, createBlog);
router.get('/me/list', requireAuth, async (req, res) => {
	// simple wrapper to list user's blogs with pagination
	const page = Number(req.query.page) || 1;
	const limit = Math.min(Number(req.query.limit) || 10, 50);
	const filter = { author: req.user.id };
	const total = await (await import('../models/blogModel.js')).default.countDocuments(filter);
	const data = await (await import('../models/blogModel.js')).default.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit);
	res.json({ total, page, limit, data });
});
router.get('/:slug', getBlog);

export default router;
