import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export async function requireAuth(req, res, next) {
  const bearer = req.headers.authorization;
  if (!bearer?.startsWith('Bearer ')) return res.status(401).json({ message: 'Please log in to continue' });
  try {
    const payload = jwt.verify(bearer.slice(7), process.env.JWT_SECRET);
    if (payload.type !== 'access') return res.status(401).json({ message: 'Invalid session' });
    const user = await User.findById(payload.sub).select('+avatar');
    if (!user) return res.status(401).json({ message: 'Account no longer exists' });
    req.user = user;
    next();
  } catch { return res.status(401).json({ message: 'Session expired. Please log in again' }); }
}
