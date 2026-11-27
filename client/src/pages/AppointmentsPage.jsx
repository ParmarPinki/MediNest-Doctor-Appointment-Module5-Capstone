import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CalendarDays, CalendarPlus2, ChevronDown, LoaderCircle } from 'lucide-react';
import AppointmentCard from '../components/AppointmentCard';
import { loadAppointments, cancelAppointment } from '../features/appointments/appointmentSlice';
import { downloadReport } from '../api/client';
import { isUpcoming } from '../utils/dates';

export default function AppointmentsPage() {
  const dispatch = useDispatch(); const { items, status, error } = useSelector((s) => s.appointments);
  const { token } = useSelector((s) => s.auth);
  const [year, setYear] = useState('all'); const [tab, setTab] = useState('all');
  useEffect(() => { dispatch(loadAppointments(year === 'all' ? undefined : year)); }, [dispatch, year]);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 2023 + 2 }, (_, i) => currentYear + 1 - i);
  const shown = useMemo(() => items.filter((item) => {
    if (tab === 'upcoming') return isUpcoming(item);
    if (tab === 'cancelled') return item.status === 'cancelled';
    if (tab === 'past') return item.status !== 'cancelled' && !isUpcoming(item);
    return true;
  }), [items, tab]);
  const cancel = async (appointment) => {
    if (!window.confirm('Cancel this appointment? This action cannot be undone.')) return;
    try { await dispatch(cancelAppointment(appointment._id)).unwrap(); toast.success('Appointment cancelled'); }
    catch (error) { toast.error(error); }
  };
  const report = async (appointment) => {
    try { await downloadReport({ token, id: appointment._id, filename: appointment.reportFilename }); }
    catch (error) { toast.error(error.message); }
  };
  return <>
    <div className="flex flex-wrap justify-between items-center gap-4 mb-8"><div><p className="eyebrow">YOUR VISIT HISTORY</p><h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2">My appointments</h1><p className="text-muted mt-2">All your care appointments, organized in one place.</p></div><Link className="btn-primary" to="/book"><CalendarPlus2 size={18} /> New appointment</Link></div>
    <div className="card p-4 md:p-5 mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">{[['all', 'All'], ['upcoming', 'Upcoming'], ['past', 'Past'], ['cancelled', 'Cancelled']].map(([value, label]) => <button type="button" key={value} className={`rounded-xl px-4 py-2.5 text-sm whitespace-nowrap font-semibold transition-colors ${tab === value ? 'bg-brand-700 text-white' : 'text-gray-500 hover:bg-gray-50'}`} onClick={() => setTab(value)}>{label}</button>)}</div>
      <label className="flex items-center gap-3 text-xs text-muted font-semibold whitespace-nowrap">Filter by year <div className="relative"><select aria-label="Filter by year" className="input !py-2 !pr-9 min-w-28 appearance-none" value={year} onChange={(e) => setYear(e.target.value)}><option value="all">All years</option>{years.map((y) => <option key={y} value={y}>{y}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-3 top-4" /></div></label>
    </div>
    {status === 'loading' ? <div className="py-20 flex items-center justify-center gap-3 text-brand-700"><LoaderCircle className="animate-spin" /> Loading appointments...</div> : status === 'failed' ? <div role="alert" className="card p-9 text-center text-red-600">{error} <button className="underline ml-2" onClick={() => dispatch(loadAppointments(year === 'all' ? undefined : year))}>Retry</button></div> : shown.length ? <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{shown.map((item) => <AppointmentCard key={item._id} appointment={item} onCancel={cancel} onDownload={report} />)}</div> : <div className="card flex flex-col items-center text-center py-16 px-6"><span className="w-20 h-20 bg-brand-50 text-brand-600 rounded-full grid place-items-center"><CalendarDays size={37} /></span><h2 className="font-bold text-xl mt-5">No appointments found</h2><p className="text-muted max-w-md text-sm leading-6 mt-2">You don't have any appointments in this view. Book your first visit or try another filter.</p><Link to="/book" className="btn-primary mt-6">Book an appointment</Link></div>}
  </>;
}
