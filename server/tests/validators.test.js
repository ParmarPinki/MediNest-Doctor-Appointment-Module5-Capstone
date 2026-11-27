import test from 'node:test';
import assert from 'node:assert/strict';
import { registerSchema, profileSchema, appointmentSchema, isValidAppointmentTime } from '../src/utils/validators.js';

test('registration validates email, phone and password strength', () => {
  const valid = { fullName: 'Aarav Kumar', email: 'Aarav@Example.com', phone: '+91 9876543210', password: 'Health123' };
  assert.equal(registerSchema.parse(valid).email, 'aarav@example.com');
  assert.equal(registerSchema.safeParse({ ...valid, password: '123' }).success, false);
  assert.equal(registerSchema.safeParse({ ...valid, email: 'not-email' }).success, false);
});
test('profile requires a valid phone and bounded text', () => {
  const payload = { fullName: 'Aarav Kumar', phone: '9876543210', gender: '', dob: '', address: '', city: '', state: '', pincode: '' };
  assert.equal(profileSchema.safeParse(payload).success, true);
  assert.equal(profileSchema.safeParse({ ...payload, phone: 'abc' }).success, false);
});
test('appointment date must be 30 minutes ahead and not over a year away', () => {
  const now = new Date('2027-01-01T10:00:00.000Z');
  assert.equal(isValidAppointmentTime('2027-01-01T11:00:00.000Z', now), true);
  assert.equal(isValidAppointmentTime('2027-01-01T10:15:00.000Z', now), false);
  assert.equal(isValidAppointmentTime('2029-01-01T10:00:00.000Z', now), false);
  assert.equal(appointmentSchema.safeParse({ doctorId: 'invalid', scheduledAt: '2027-01-01T11:00:00.000Z', comments: '' }).success, false);
});
