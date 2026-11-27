import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { uploadAvatar } from '../middleware/upload.js';
import { formatZodError, profileSchema } from '../utils/validators.js';
import { hasValidFileSignature } from '../utils/fileSignatures.js';

const router = Router();
router.use(requireAuth);

router.patch('/me', async (req, res, next) => {
  try {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: formatZodError(parsed.error) });
    Object.assign(req.user, parsed.data);
    await req.user.save();
    res.json({ user: req.user.toSafeObject() });
  } catch (error) { next(error); }
});

router.post('/me/avatar', uploadAvatar, async (req, res, next) => {
  try {
    if (!req.file || !hasValidFileSignature(req.file.buffer, req.file.mimetype)) return res.status(400).json({ message: 'Choose a valid JPG, PNG, or WebP image (max 2 MB)' });
    req.user.avatar = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    await req.user.save();
    res.json({ user: req.user.toSafeObject() });
  } catch (error) { next(error); }
});

export default router;
