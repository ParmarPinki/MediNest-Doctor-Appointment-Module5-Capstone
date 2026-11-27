import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, CalendarDays, CalendarPlus2, HeartPulse, Stethoscope, UsersRound, UserRound } from 'lucide-react';
import AppointmentCard from '../components/AppointmentCard';
import ProfileForm from '../components/ProfileForm';
import SectionHeader from '../components/SectionHeader';
import { loadAppointments } from '../features/appointments/appointmentSlice';
import { isUpcoming } from '../utils/dates';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { items } = useSelector((s) => s.appointments);
  useEffect(() => { dispatch(loadAppointments()); }, [dispatch]);
  const upcoming = items.filter(isUpcoming).sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));
  const firstName = user?.fullName?.trim().split(' ')[0] || 'there';
  return <>
    <div className="flex flex-wrap items-center justify-between gap-5 mb-8"><div><p className="eyebrow">YOUR HEALTH DASHBOARD</p><h1 className="font-black tracking-tight text-3xl md:text-4xl mt-2">Good to see you, {firstName} <span aria-hidden="true">👋</span></h1><p className="text-muted mt-2">Here’s your space to stay on top of your care.</p></div><Link className="btn-primary" to="/book"><CalendarPlus2 size={18} /> Book appointment</Link></div>
    <div className="grid sm:grid-cols-3 gap-4 mb-8">
      {[
        { label: 'Total appointments', value: items.length, icon: CalendarDays, bg: 'bg-brand-50 text-brand-700' },
        { label: 'Upcoming visits', value: upcoming.length, icon: CalendarCheck2, bg: 'bg-blue-50 text-blue-600' },
        { label: 'Care services', value: '6+', icon: Stethoscope, bg: 'bg-emerald-50 text-emerald-600' }
      ].map(({ label, value, icon: Icon, bg }) => <div className="card p-5 flex items-center gap-4" key={label}><span className={`w-14 h-14 rounded-2xl grid place-items-center ${bg}`}><Icon size={26} /></span><div><span className="text-2xl font-extrabold block">{value}</span><span className="text-xs text-muted font-semibold">{label}</span></div></div>)}
    </div>
    <div className="grid xl:grid-cols-[1.6fr_1fr] gap-6 items-start">
      <ProfileForm embedded />
      <div className="space-y-6">
        <section className="card p-6"><div className="flex justify-between items-center mb-5"><h2 className="font-bold text-lg text-ink">Quick actions</h2><HeartPulse size={19} className="text-brand-600" /></div><div className="space-y-2">{[
          { to: '/book', icon: CalendarPlus2, label: 'Schedule a new appointment', bg: 'bg-brand-50 text-brand-700' },
          { to: '/appointments', icon: CalendarCheck2, label: 'View my appointments', bg: 'bg-blue-50 text-blue-600' },
          { to: '/services', icon: Stethoscope, label: 'Explore medical services', bg: 'bg-emerald-50 text-emerald-600' },
          { to: '/dashboard/doctors', icon: UsersRound, label: 'Meet our doctors', bg: 'bg-indigo-50 text-indigo-600' }
        ].map(({ to, icon: Icon, label, bg }) => <Link to={to} key={to} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-sm font-semibold"><span className={`w-10 h-10 rounded-xl grid place-items-center ${bg}`}><Icon size={19} /></span><span className="flex-1">{label}</span><ArrowRight size={16} className="text-gray-400" /></Link>)}</div></section>
        <section className="card p-6"><div className="flex items-center justify-between mb-4"><h2 className="font-bold text-lg text-ink">Next appointment</h2><Link to="/appointments" className="text-xs font-bold text-brand-700 hover:underline">View all</Link></div>{upcoming.length ? <div className="[&_.card]:shadow-none [&_.card]:border-gray-100"><AppointmentCard appointment={upcoming[0]} compact /></div> : <div className="text-center py-10 rounded-2xl bg-brand-50/60"><CalendarDays className="mx-auto text-brand-400" size={34} /><p className="text-sm font-semibold mt-3">No upcoming appointments</p><p className="text-xs text-muted mt-2">Let's get your next visit scheduled.</p><Link to="/book" className="inline-flex mt-5 text-xs font-bold text-brand-700">Book a visit <ArrowRight size={14} className="ml-1" /></Link></div>}</section>
      </div>
    </div>
  </>;
}
