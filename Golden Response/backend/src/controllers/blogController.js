import Blog from '../models/blogModel.js';
import slugify from 'slugify';

export const listBlogs = async (req, res) => {
  const q = req.query.q || '';
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 10, 50);
  const filter = { status: 'published' };
  if (q) filter.$text = { $search: q };
  const total = await Blog.countDocuments(filter);
  const blogs = await Blog.find(filter).sort({ publishedAt: -1 }).skip((page - 1) * limit).limit(limit).select('title description slug author coverUrl readingTime likesCount viewsCount');
  res.json({ total, page, limit, data: blogs });
};

export const getBlog = async (req, res) => {
  const { slug } = req.params;
  const blog = await Blog.findOne({ slug }).populate('author', 'name username avatarUrl');
  if (!blog) return res.status(404).json({ error: 'Not found' });
  // increment views (best-effort)
  blog.viewsCount = (blog.viewsCount || 0) + 1;
  await blog.save();
  res.json({ blog });
};

export const createBlog = async (req, res) => {
  const { title, description, content, categories = [], tags = [], coverUrl, status = 'draft' } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const slug = slugify(title, { lower: true, strict: true });
  const readingTime = Math.max(1, Math.round((content || '').split(' ').length / 200));
  const blog = await Blog.create({ author: req.user.id, title, description, content, slug, categories, tags, coverUrl, status, readingTime });
  res.status(201).json({ blog });
};
