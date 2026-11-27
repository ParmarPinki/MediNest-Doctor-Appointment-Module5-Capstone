import { z } from 'zod';

const name = z.string().trim().min(2, 'Name needs at least 2 characters').max(80);
const phone = z.string().trim().regex(/^\+?[0-9 ()-]{8,18}$/, 'Enter a valid contact number');
const email = z.string().trim().email('Enter a valid email address').max(254).toLowerCase();

export const registerSchema = z.object({
  fullName: name,
  email,
  phone,
  password: z.string().min(8, 'Use at least 8 characters').max(72)
    .regex(/[a-zA-Z]/, 'Include a letter').regex(/[0-9]/, 'Include a number')
}).strict();

export const loginSchema = z.object({ email, password: z.string().min(1) }).strict();

export const profileSchema = z.object({
  fullName: name,
  phone,
  gender: z.enum(['', 'Female', 'Male', 'Other', 'Prefer not to say']),
  dob: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value && value >= '1900-01-01' && date <= new Date();
  }, 'Enter a valid date of birth')]),
  address: z.string().trim().max(200), city: z.string().trim().max(60),
  state: z.string().trim().max(60), pincode: z.string().trim().max(12)
}).strict();

export const appointmentSchema = z.object({
  doctorId: z.string().regex(/^[0-9a-f]{24}$/i, 'Please select a doctor'),
  scheduledAt: z.string().datetime({ offset: true }).or(z.string().datetime()),
  comments: z.string().trim().max(1000).default('')
}).strict();

export function isValidAppointmentTime(value, now = new Date()) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.getTime() >= now.getTime() + 30 * 60 * 1000
    && date.getTime() <= now.getTime() + 366 * 24 * 60 * 60 * 1000;
}

export function formatZodError(error) {
  return error.issues.map((issue) => issue.message).join('; ');
}
