import Doctor from './models/Doctor.js';
import Service from './models/Service.js';

const doctors = [
  { name: 'Dr. Rohan Mehta', department: 'General Medicine', specialty: 'General Physician', experience: 9, initials: 'RM', color: '#e0e7ff' },
  { name: 'Dr. Aditi Sharma', department: 'Dentistry', specialty: 'Dental Surgeon', experience: 8, initials: 'AS', color: '#fce7f3' },
  { name: 'Dr. Kavya Rao', department: 'Gynecology', specialty: 'Gynecologist', experience: 12, initials: 'KR', color: '#fef3c7' },
  { name: 'Dr. Arjun Gupta', department: 'Cardiology', specialty: 'Cardiologist', experience: 14, initials: 'AG', color: '#d1fae5' },
  { name: 'Dr. Neha Kapoor', department: 'Dermatology', specialty: 'Dermatologist', experience: 7, initials: 'NK', color: '#fce7f3' },
  { name: 'Dr. Imran Ali', department: 'Ayurveda', specialty: 'Ayurveda Specialist', experience: 11, initials: 'IA', color: '#dcfce7' },
  { name: 'Dr. Priya Nair', department: 'Radiology', specialty: 'Radiologist', experience: 10, initials: 'PN', color: '#e0f2fe' }
];
const services = [
  { name: 'Regular Healthcare Package', description: 'Everyday wellness checks, preventive screenings, and general health guidance.', category: 'Wellness', icon: 'heart-pulse', tone: 'lavender' },
  { name: 'CT-Scan & X-Ray', description: 'Diagnostic imaging support for informed and timely medical decisions.', category: 'Diagnostics', icon: 'scan-line', tone: 'blue' },
  { name: 'Lab Test', description: 'A selection of routine laboratory investigations and health assessments.', category: 'Diagnostics', icon: 'flask-conical', tone: 'orange' },
  { name: 'Gynae Health', description: 'Consultations and preventive care focused on women’s health.', category: 'Specialty Care', icon: 'flower-2', tone: 'pink' },
  { name: 'Ayurveda Treatment', description: 'Holistic wellness and Ayurveda-based consultation services.', category: 'Holistic Care', icon: 'leaf', tone: 'green' },
  { name: 'Dental Checkup', description: 'Routine dental consultations and oral health checkups.', category: 'Specialty Care', icon: 'smile', tone: 'lavender' }
];

export async function ensureSeedData() {
  await Promise.all([
    ...doctors.map(({ name, ...rest }) => Doctor.updateOne({ name }, { $setOnInsert: { name, ...rest } }, { upsert: true })),
    ...services.map(({ name, ...rest }) => Service.updateOne({ name }, { $setOnInsert: { name, ...rest } }, { upsert: true }))
  ]);
}
