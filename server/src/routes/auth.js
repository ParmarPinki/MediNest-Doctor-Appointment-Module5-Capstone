import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';
import { formatZodError, loginSchema, registerSchema } from '../utils/validators.js';

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Too many attempts. Please try later.' } });
const makeToken = (user) => jwt.sign({ sub: user.id, type: 'access' }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', limiter, async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: formatZodError(parsed.error) });
    const { password, ...input } = parsed.data;
    const exists = await User.exists({ email: input.email });
    if (exists) return res.status(409).json({ message: 'An account with this email already exists' });
    const user = await User.create({ ...input, passwordHash: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: makeToken(user), user: user.toSafeObject() });
  } catch (error) { next(error); }
});

router.post('/login', limiter, async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: formatZodError(parsed.error) });
    const user = await User.findOne({ email: parsed.data.email }).select('+passwordHash +avatar');
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash)))
      return res.status(401).json({ message: 'Incorrect email or password' });
    res.json({ token: makeToken(user), user: user.toSafeObject() });
  } catch (error) { next(error); }
});

router.get('/me', requireAuth, (req, res) => res.json({ user: req.user.toSafeObject() }));

export default router;
