import express from 'express';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { addComment, replyComment, updateComment, deleteComment, getComments } from '../controllers/commentController.js';

const router = express.Router();

router.get('/blog/:blogId', getComments);
router.post('/blog/:blogId', requireAuth, addComment);
router.post('/:commentId/reply', requireAuth, replyComment);
router.patch('/:commentId', requireAuth, updateComment);
router.delete('/:commentId', requireAuth, deleteComment);

export default router;
