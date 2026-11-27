import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String, required: true, index: true },
  specialty: { type: String, required: true },
  experience: { type: Number, default: 0 },
  initials: { type: String, required: true },
  color: { type: String, default: '#ede9fe' }
}, { timestamps: true });

export default mongoose.model('Doctor', doctorSchema);
