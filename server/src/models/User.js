import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, lowercase: true, trim: true, unique: true },
  phone: { type: String, required: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  gender: { type: String, enum: ['', 'Female', 'Male', 'Other', 'Prefer not to say'], default: '' },
  dob: { type: String, default: '' },
  address: { type: String, default: '', maxlength: 200 },
  city: { type: String, default: '', maxlength: 60 },
  state: { type: String, default: '', maxlength: 60 },
  pincode: { type: String, default: '', maxlength: 12 },
  avatar: { type: String, default: '', select: false }
}, { timestamps: true });

userSchema.methods.toSafeObject = function () {
  const { _id, fullName, email, phone, gender, dob, address, city, state, pincode, avatar, createdAt } = this;
  return { id: _id.toString(), fullName, email, phone, gender, dob, address, city, state, pincode, avatar: avatar || '', createdAt };
};

export default mongoose.model('User', userSchema);
