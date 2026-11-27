import { Router } from 'express';
import mongoose from 'mongoose';
import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadReport } from '../middleware/upload.js';
import { appointmentSchema, formatZodError, isValidAppointmentTime } from '../utils/validators.js';
import { hasValidFileSignature } from '../utils/fileSignatures.js';

const router = Router();
router.use(requireAuth);

router.get('/', async (req, res, next) => {
  try {
    // Scope every listing query to the authenticated patient, including filtered searches.
    const query = { patient: req.user._id };
    if (req.query.year !== undefined) {
      const year = Number(req.query.year);
      if (!Number.isInteger(year) || year < 2020 || year > 2100)
        return res.status(400).json({ message: 'Invalid year filter' });
      query.scheduledAt = { $gte: new Date(`${year}-01-01T00:00:00Z`), $lt: new Date(`${year + 1}-01-01T00:00:00Z`) };
    }
    const appointments = await Appointment.find(query).populate('doctor', 'name department specialty experience initials color').sort({ scheduledAt: -1 }).lean();
    res.json({ appointments: appointments.map(({ report, ...entry }) => ({ ...entry, hasReport: !!report?.filename, reportFilename: report?.filename || '' })) });
  } catch (error) { next(error); }
});

router.post('/', uploadReport, async (req, res, next) => {
  try {
    const parsed = appointmentSchema.safeParse({ doctorId: req.body.doctorId, scheduledAt: req.body.scheduledAt, comments: req.body.comments || '' });
    if (!parsed.success) return res.status(400).json({ message: formatZodError(parsed.error) });
    if (!isValidAppointmentTime(parsed.data.scheduledAt))
      return res.status(400).json({ message: 'Choose a time at least 30 minutes from now and within the next year' });
    if (req.file && !hasValidFileSignature(req.file.buffer, req.file.mimetype)) return res.status(400).json({ message: 'Invalid report file content' });
    const doctor = await Doctor.findById(parsed.data.doctorId);
    if (!doctor) return res.status(404).json({ message: 'Selected doctor not found' });
    // Give a helpful conflict message before insertion; the partial unique MongoDB index
    // remains the final protection against two simultaneous requests booking one slot.
    const existing = await Appointment.exists({ doctor: doctor._id, scheduledAt: new Date(parsed.data.scheduledAt), status: 'booked' });
    if (existing) return res.status(409).json({ message: 'This time slot was just booked. Please choose another time.' });
    const appointment = await Appointment.create({
      patient: req.user._id, doctor: doctor._id, department: doctor.department,
      scheduledAt: new Date(parsed.data.scheduledAt), comments: parsed.data.comments,
      ...(req.file ? { report: { filename: req.file.originalname.slice(0, 120), mimetype: req.file.mimetype, data: req.file.buffer } } : {})
    });
    await appointment.populate('doctor', 'name department specialty experience initials color');
    res.status(201).json({ appointment: { ...appointment.toObject(), report: undefined, hasReport: !!req.file, reportFilename: req.file?.originalname || '' } });
  } catch (error) { next(error); }
});

router.patch('/:id/cancel', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid appointment ID' });
    const appointment = await Appointment.findOne({ _id: req.params.id, patient: req.user._id });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    if (appointment.status !== 'booked' || appointment.scheduledAt <= new Date())
      return res.status(400).json({ message: 'Only future booked appointments can be cancelled' });
    appointment.status = 'cancelled';
    await appointment.save();
    res.json({ message: 'Appointment cancelled' });
  } catch (error) { next(error); }
});

router.get('/:id/report', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid appointment ID' });
    // Fetch binary report bytes only for an authorized download, never in list responses.
    const appointment = await Appointment.findOne({ _id: req.params.id, patient: req.user._id }).select('+report.data');
    if (!appointment?.report?.data) return res.status(404).json({ message: 'Report not found' });
    res.set({ 'Content-Type': appointment.report.mimetype, 'Content-Disposition': `attachment; filename="${appointment.report.filename.replace(/[^a-zA-Z0-9._-]/g, '_')}"`, 'X-Content-Type-Options': 'nosniff' });
    res.send(appointment.report.data);
  } catch (error) { next(error); }
});

export default router;
