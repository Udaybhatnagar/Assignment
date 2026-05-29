import { Like, Bookmark, Follow } from '../models/interactionModels.js';
import Blog from '../models/blogModel.js';
import User from '../models/userModel.js';

export const likeBlog = async (req, res) => {
  const blogId = req.params.id;
  const exists = await Like.findOne({ user: req.user.id, blog: blogId });
  if (exists) return res.status(400).json({ error: 'Already liked' });
  await Like.create({ user: req.user.id, blog: blogId });
  await Blog.findByIdAndUpdate(blogId, { $inc: { likesCount: 1 } });
  res.json({ ok: true });
};

export const unlikeBlog = async (req, res) => {
  const blogId = req.params.id;
  const removed = await Like.findOneAndDelete({ user: req.user.id, blog: blogId });
  if (removed) await Blog.findByIdAndUpdate(blogId, { $inc: { likesCount: -1 } });
  res.json({ ok: true });
};

export const bookmarkBlog = async (req, res) => {
  const blogId = req.params.id;
  const exists = await Bookmark.findOne({ user: req.user.id, blog: blogId });
  if (exists) return res.status(400).json({ error: 'Already bookmarked' });
  const bookmark = await Bookmark.create({ user: req.user.id, blog: blogId });
  res.status(201).json({ bookmark });
};

export const removeBookmark = async (req, res) => {
  const id = req.params.id;
  await Bookmark.findByIdAndDelete(id);
  res.json({ ok: true });
};

export const followUser = async (req, res) => {
  const toFollow = req.params.id;
  if (toFollow === req.user.id) return res.status(400).json({ error: 'Cannot follow yourself' });
  const exists = await Follow.findOne({ follower: req.user.id, following: toFollow });
  if (exists) return res.status(400).json({ error: 'Already following' });
  await Follow.create({ follower: req.user.id, following: toFollow });
  await User.findByIdAndUpdate(toFollow, { $inc: { followersCount: 1 } });
  res.json({ ok: true });
};

export const unfollowUser = async (req, res) => {
  const toUnfollow = req.params.id;
  await Follow.findOneAndDelete({ follower: req.user.id, following: toUnfollow });
  await User.findByIdAndUpdate(toUnfollow, { $inc: { followersCount: -1 } });
  res.json({ ok: true });
};
