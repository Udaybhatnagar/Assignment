import express from 'express';
import { requireAuth } from '../middlewares/authMiddleware.js';
import { likeBlog, unlikeBlog, bookmarkBlog, removeBookmark, followUser, unfollowUser } from '../controllers/interactionController.js';

const router = express.Router();

router.post('/blogs/:id/like', requireAuth, likeBlog);
router.delete('/blogs/:id/like', requireAuth, unlikeBlog);
router.post('/blogs/:id/bookmark', requireAuth, bookmarkBlog);
router.delete('/bookmarks/:id', requireAuth, removeBookmark);
router.post('/users/:id/follow', requireAuth, followUser);
router.delete('/users/:id/follow', requireAuth, unfollowUser);

export default router;
