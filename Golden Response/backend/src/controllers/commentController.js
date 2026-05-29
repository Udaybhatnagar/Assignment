import Comment from '../models/commentModel.js';
import Blog from '../models/blogModel.js';

export const getComments = async (req, res) => {
  const { blogId } = req.params;
  const comments = await Comment.find({ blog: blogId }).populate('author', 'name username avatarUrl').sort({ createdAt: 1 });
  res.json({ data: comments });
};

export const addComment = async (req, res) => {
  const { blogId } = req.params;
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: 'Content required' });
  const comment = await Comment.create({ blog: blogId, author: req.user.id, content });
  await Blog.findByIdAndUpdate(blogId, { $inc: { commentsCount: 1 } });
  res.status(201).json({ comment });
};

export const replyComment = async (req, res) => {
  const { commentId } = req.params;
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: 'Content required' });
  const parent = await Comment.findById(commentId);
  if (!parent) return res.status(404).json({ error: 'Parent comment not found' });
  const reply = await Comment.create({ blog: parent.blog, author: req.user.id, content, parent: parent._id });
  await Blog.findByIdAndUpdate(parent.blog, { $inc: { commentsCount: 1 } });
  res.status(201).json({ reply });
};

export const updateComment = async (req, res) => {
  const { commentId } = req.params;
  const { content } = req.body;
  const comment = await Comment.findById(commentId);
  if (!comment) return res.status(404).json({ error: 'Not found' });
  if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  comment.content = content || comment.content;
  comment.updatedAt = new Date();
  await comment.save();
  res.json({ comment });
};

export const deleteComment = async (req, res) => {
  const { commentId } = req.params;
  const comment = await Comment.findById(commentId);
  if (!comment) return res.status(404).json({ error: 'Not found' });
  if (comment.author.toString() !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  await comment.remove();
  await Blog.findByIdAndUpdate(comment.blog, { $inc: { commentsCount: -1 } });
  res.json({ ok: true });
};
