import { CalendarDays, Clock3, FileDown, MapPin, XCircle } from 'lucide-react';
import { formatVisitDate, formatVisitTime, isUpcoming } from '../utils/dates';

export default function AppointmentCard({ appointment, onCancel, onDownload, compact = false }) {
  const doctor = appointment.doctor;
  return <article className="card overflow-hidden hover:shadow-glow transition-all duration-200">
    <div className="relative h-28 bg-gradient-to-br from-brand-100 via-purple-50 to-blue-50 px-6 pt-5 flex items-start justify-between">
      <div className="flex items-center gap-2 text-brand-800 text-xs font-semibold"><CalendarDays size={15} /> {formatVisitDate(appointment.scheduledAt)}</div>
      <span className={`text-xs font-bold rounded-full px-3 py-1.5 ${appointment.status === 'cancelled' ? 'bg-red-100 text-red-700' : appointment.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-white text-emerald-700'}`}>{appointment.status === 'booked' ? 'Confirmed' : appointment.status}</span>
      <div className="absolute right-8 -bottom-5 rounded-2xl w-20 h-20 flex items-center justify-center font-black text-2xl shadow-sm border-4 border-white text-brand-800" style={{ background: doctor?.color || '#ede9fe' }} aria-hidden="true">{doctor?.initials || 'MD'}</div>
    </div>
    <div className="p-6 pt-7">
      <p className="text-xs text-brand-700 font-bold uppercase tracking-wider">{appointment.department}</p>
      <h3 className="text-lg font-bold text-ink mt-1">{doctor?.name || 'Assigned doctor'}</h3>
      <p className="text-sm text-muted">{doctor?.specialty || 'Medical specialist'}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm text-gray-600">
        <span className="flex items-center gap-2"><Clock3 size={15} className="text-brand-500" />{formatVisitTime(appointment.scheduledAt)}</span>
        <span className="flex items-center gap-2"><MapPin size={15} className="text-brand-500" />MediNest Clinic</span>
      </div>
      {!compact && appointment.comments && <p className="bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 mt-4 text-xs text-gray-600 line-clamp-3">{appointment.comments}</p>}
      <div className="flex items-center flex-wrap gap-2 mt-5 pt-4 border-t border-gray-100">
        {appointment.hasReport && <button type="button" className="btn-secondary !py-2 !px-3 !text-xs" onClick={() => onDownload?.(appointment)}><FileDown size={14} /> Report</button>}
        {isUpcoming(appointment) && !compact && <button type="button" className="ml-auto btn-danger" onClick={() => onCancel?.(appointment)}><XCircle size={15} /> Cancel booking</button>}
        {!appointment.hasReport && (!isUpcoming(appointment) || compact) && <span className="text-xs text-gray-400">{compact ? 'View in My appointments' : 'Appointment details'}</span>}
      </div>
    </div>
  </article>;
}
