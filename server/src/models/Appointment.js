import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  department: { type: String, required: true },
  scheduledAt: { type: Date, required: true, index: true },
  comments: { type: String, default: '', maxlength: 1000 },
  status: { type: String, enum: ['booked', 'cancelled', 'completed'], default: 'booked' },
  report: {
    filename: String, mimetype: String, data: { type: Buffer, select: false }
  }
}, { timestamps: true });

// One doctor cannot receive two active bookings at the exact same time.
appointmentSchema.index({ doctor: 1, scheduledAt: 1 }, { unique: true, partialFilterExpression: { status: 'booked' } });

export default mongoose.model('Appointment', appointmentSchema);
