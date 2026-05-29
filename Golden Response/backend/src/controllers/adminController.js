import User from '../models/userModel.js';
import Blog from '../models/blogModel.js';

export const getAllUsers = async (req, res) => {
  const users = await User.find().select('-passwordHash -refreshTokenHash');
  res.json({ data: users });
};

export const suspendUser = async (req, res) => {
  const id = req.params.id;
  const user = await User.findById(id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  user.isSuspended = !user.isSuspended;
  await user.save();
  res.json({ ok: true, isSuspended: user.isSuspended });
};

export const getAllBlogs = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const total = await Blog.countDocuments();
  const data = await Blog.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).populate('author', 'name username');
  res.json({ total, page, limit, data });
};

export const featureBlog = async (req, res) => {
  const id = req.params.id;
  const blog = await Blog.findById(id);
  if (!blog) return res.status(404).json({ error: 'Not found' });
  blog.featured = !blog.featured;
  await blog.save();
  res.json({ ok: true, featured: blog.featured });
};
