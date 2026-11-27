import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarPlus2, Stethoscope } from 'lucide-react';
import { bookingLinkForDoctor, signupLinkForBooking } from '../utils/doctorBooking';

export default function DoctorCard({ doctor, guest = false }) {
  const bookingPath = bookingLinkForDoctor(doctor);
  const destination = guest ? signupLinkForBooking(bookingPath) : bookingPath;
  return (
    <article className="card flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-glow">
      <div className="relative bg-gradient-to-br from-brand-50 via-white to-indigo-50 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="grid h-20 w-20 place-items-center rounded-[24px] text-2xl font-extrabold text-brand-800 ring-4 ring-white shadow-sm" style={{ backgroundColor: doctor.color || '#ede9fe' }} aria-hidden="true">
            {doctor.initials || doctor.name.split(' ').slice(-2).map((part) => part[0]).join('')}
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-[11px] font-bold text-brand-700">
            <Stethoscope size={14} aria-hidden="true" /> {doctor.department}
          </span>
        </div>
        <div className="mt-5">
          <h3 className="text-xl font-extrabold tracking-tight text-ink">{doctor.name}</h3>
          <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-muted"><Stethoscope size={16} className="text-brand-600" aria-hidden="true" /> {doctor.specialty}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:px-7">
        <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-5">
          <span className="text-xs font-semibold text-muted">Clinical experience</span>
          <span className="text-sm font-extrabold text-ink">{doctor.experience} {doctor.experience === 1 ? 'year' : 'years'}</span>
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">Select this specialist to continue to the appointment form.</p>
        <Link to={destination} className="btn-primary mt-auto !w-full !justify-between !px-5 !py-3.5 focus-visible:ring-4 focus-visible:ring-brand-300" aria-label={`Book appointment with ${doctor.name}`}>
          <span className="inline-flex items-center gap-2"><CalendarPlus2 size={17} aria-hidden="true" /> Book appointment</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
