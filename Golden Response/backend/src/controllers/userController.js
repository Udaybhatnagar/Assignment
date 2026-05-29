import User from '../models/userModel.js';
import fs from 'fs';
import path from 'path';

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-passwordHash -refreshTokenHash');
  res.json({ user });
};

export const updateProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  const { name, bio, website, socialLinks } = req.body;
  if (name) user.name = name;
  if (bio) user.bio = bio;
  if (website) user.website = website;
  if (socialLinks) {
    try { user.socialLinks = JSON.parse(socialLinks); } catch (e) { user.socialLinks = user.socialLinks; }
  }
  // handle avatar file
  if (req.file && req.file.filename) {
    // remove old file if present and hosted in uploads
    if (user.avatarUrl && user.avatarUrl.startsWith('/uploads/')) {
      const oldPath = path.join(process.cwd(), 'server', user.avatarUrl);
      try { if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath); } catch (e) {}
    }
    user.avatarUrl = `/uploads/${req.file.filename}`;
  }
  await user.save();
  res.json({ user: { id: user._id, name: user.name, username: user.username, email: user.email, avatarUrl: user.avatarUrl, bio: user.bio, website: user.website, socialLinks: user.socialLinks } });
};
