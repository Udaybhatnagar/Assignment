import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import User from '../models/userModel.js';

const signAccess = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_EXP || '15m' });

const generateRefreshToken = () => crypto.randomBytes(48).toString('hex');

export const register = async (req, res) => {
  const { name, username, email, password } = req.body;
  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) return res.status(409).json({ error: 'User exists' });
  const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT_ROUNDS || 10));
  const passwordHash = await bcrypt.hash(password, salt);
  const user = await User.create({ name, username, email, passwordHash });
  // issue tokens
  const accessToken = signAccess(user);
  const refreshToken = generateRefreshToken();
  const refreshHash = await bcrypt.hash(refreshToken, 10);
  user.refreshTokenHash = refreshHash;
  await user.save();
  res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/api/auth/refresh', maxAge: 1000 * 60 * 60 * 24 * 30 });
  res.json({ user: { id: user._id, name: user.name, username: user.username, email: user.email }, accessToken });
};

export const login = async (req, res) => {
  const { emailOrUsername, password } = req.body;
  const user = await User.findOne({ $or: [{ email: emailOrUsername }, { username: emailOrUsername }] });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const accessToken = signAccess(user);
  const refreshToken = generateRefreshToken();
  const refreshHash = await bcrypt.hash(refreshToken, 10);
  user.refreshTokenHash = refreshHash;
  await user.save();
  res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/api/auth/refresh', maxAge: 1000 * 60 * 60 * 24 * 30 });
  res.json({ user: { id: user._id, name: user.name, username: user.username }, accessToken });
};

export const refreshToken = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(401).json({ error: 'No refresh token' });
  const user = await User.findOne({ refreshTokenHash: { $exists: true } });
  if (!user) return res.status(401).json({ error: 'Invalid refresh token' });
  const ok = await bcrypt.compare(token, user.refreshTokenHash);
  if (!ok) return res.status(401).json({ error: 'Invalid refresh token' });
  const accessToken = signAccess(user);
  // rotate refresh token
  const newRefresh = generateRefreshToken();
  user.refreshTokenHash = await bcrypt.hash(newRefresh, 10);
  await user.save();
  res.cookie('refreshToken', newRefresh, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/api/auth/refresh', maxAge: 1000 * 60 * 60 * 24 * 30 });
  res.json({ accessToken });
};

export const logout = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (user) {
    user.refreshTokenHash = undefined;
    await user.save();
  }
  res.clearCookie('refreshToken', { path: '/api/auth/refresh' });
  res.json({ ok: true });
};

export const getCurrent = async (req, res) => {
  const user = await User.findById(req.user.id).select('-passwordHash -refreshTokenHash');
  res.json({ user });
};
