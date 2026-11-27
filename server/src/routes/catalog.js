import { Router } from 'express';
import Doctor from '../models/Doctor.js';
import Service from '../models/Service.js';

const router = Router();
router.get('/services', async (_req, res, next) => {
  try { res.json({ services: await Service.find().sort({ name: 1 }).lean() }); } catch (error) { next(error); }
});
router.get('/doctors', async (req, res, next) => {
  try {
    const query = typeof req.query.department === 'string' && req.query.department.length < 80
      ? { department: req.query.department } : {};
    res.json({ doctors: await Doctor.find(query).sort({ name: 1 }).lean() });
  } catch (error) { next(error); }
});
export default router;
