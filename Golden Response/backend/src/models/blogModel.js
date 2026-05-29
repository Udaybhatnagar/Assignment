import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  description: { type: String },
  content: { type: String },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  coverUrl: { type: String },
  categories: [{ type: String }],
  tags: [{ type: String }],
  readingTime: { type: Number },
  likesCount: { type: Number, default: 0 },
  viewsCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

blogSchema.index({ title: 'text', description: 'text', content: 'text' });

export default mongoose.model('Blog', blogSchema);
