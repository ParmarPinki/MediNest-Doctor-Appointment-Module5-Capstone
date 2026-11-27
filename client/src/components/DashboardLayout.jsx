import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { CalendarCheck2, CalendarPlus2, Camera, ChevronRight, HeartPulse, LayoutDashboard, LogOut, Menu, Stethoscope, UsersRound, UserRound, X } from 'lucide-react';
import Brand from './Brand';
import Avatar from './Avatar';
import { logout, saveAvatar } from '../features/auth/authSlice';

const links = [
  { to: '/dashboard', text: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile', text: 'My profile', icon: UserRound },
  { to: '/book', text: 'Book appointment', icon: CalendarPlus2 },
  { to: '/appointments', text: 'My appointments', icon: CalendarCheck2 },
  { to: '/services', text: 'Our services', icon: Stethoscope },
  { to: '/dashboard/doctors', text: 'Our doctors', icon: UsersRound }
];
const titles = { '/dashboard': 'Patient Dashboard', '/profile': 'My Profile', '/book': 'Book an Appointment', '/appointments': 'My Appointments', '/services': 'Our Services', '/dashboard/doctors': 'Our Doctors' };
export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch(); const navigate = useNavigate(); const location = useLocation();
  const signOut = () => { dispatch(logout()); navigate('/login'); };
  const uploadSidebarPhoto = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) { toast.error('Use JPG, PNG or WebP (max 2 MB)'); return; }
    try { await dispatch(saveAvatar(file)).unwrap(); toast.success('Profile picture updated'); }
    catch (error) { toast.error(error); }
    finally { event.target.value = ''; }
  };
  return <div className="min-h-screen bg-canvas">
    <div className="fixed top-0 inset-x-0 z-30 h-[73px] border-b border-gray-100 bg-white/95 backdrop-blur flex items-center justify-between gap-4 px-4 md:px-8">
      <div className="flex items-center gap-3"><button type="button" onClick={() => window.innerWidth >= 1024 ? setExpanded(!expanded) : setOpen(!open)} aria-label="Toggle navigation" className="icon-button"><Menu size={22} /></button><Brand /></div>
      <nav aria-label="Quick navigation" className="hidden xl:flex gap-1.5 items-center">{[['/services','Services'],['/dashboard/doctors','Doctors'],['/book','Book an appointment'],['/appointments','My appointments']].map(([to,label]) => <NavLink key={to} to={to} className={({isActive}) => `rounded-full px-3.5 py-2 text-xs font-bold transition-colors ${isActive ? 'bg-brand-700 text-white' : 'text-brand-700 hover:bg-brand-50'}`}>{label}</NavLink>)}</nav>
      <div className="flex items-center gap-3"><span className="hidden sm:block text-right"><span className="block text-sm text-ink font-semibold">{user?.fullName}</span><span className="block text-xs text-muted">Patient account</span></span><Avatar name={user?.fullName} image={user?.avatar} /><button type="button" className="hidden sm:grid icon-button ml-2" aria-label="Log out" title="Log out" onClick={signOut}><LogOut size={18} /></button></div>
    </div>
    {open && <button type="button" aria-label="Close navigation overlay" className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setOpen(false)} />}
    <aside className={`fixed z-40 lg:z-20 left-0 top-[73px] bottom-0 w-[265px] bg-white border-r border-gray-100 p-5 flex flex-col transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} ${expanded ? 'lg:translate-x-0' : 'lg:-translate-x-full'}`}>
      <div className="lg:hidden flex justify-end"><button type="button" className="icon-button" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={20} /></button></div>
      <div className="flex flex-col items-center text-center py-6 border-b border-gray-100"><div className="relative"><Avatar name={user?.fullName} image={user?.avatar} size="xl" /><label title="Upload profile picture" className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-brand-700 text-white p-2 ring-2 ring-white hover:bg-brand-800"><Camera size={15} /><input aria-label="Upload sidebar profile photo" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={uploadSidebarPhoto} /></label></div><h3 className="mt-4 text-lg font-bold text-ink">{user?.fullName}</h3><p className="text-xs text-muted mt-1">Patient Portal</p></div>
      <span className="mt-7 mb-3 px-3 text-[10px] text-gray-400 font-bold tracking-[.17em] uppercase">Main menu</span>
      <nav className="flex flex-col gap-1.5" aria-label="Patient navigation">{links.map(({ to, text, icon: Icon }) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `nav-item ${isActive ? 'nav-active' : ''}`}><Icon size={19} /><span>{text}</span><ChevronRight size={14} className="ml-auto opacity-50" /></NavLink>)}</nav>
      <div className="mt-auto pt-5"><button type="button" onClick={signOut} className="nav-item w-full text-red-500 hover:bg-red-50"><LogOut size={18} /> Log out</button><p className="text-[10px] text-gray-400 pt-5 px-3">MediNest Patient Portal · Demo</p></div>
    </aside>
    <main className={`${expanded ? 'lg:ml-[265px]' : 'lg:ml-0'} pt-[73px] min-h-screen transition-[margin] duration-200`}>
      <div className="p-5 sm:p-7 lg:p-10 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-2 text-xs text-muted mb-5"><span>Patient Portal</span><ChevronRight size={13} /><span className="text-brand-700 font-semibold">{titles[location.pathname] || 'Dashboard'}</span></div>
        <Outlet />
        <footer className="mt-16 text-center text-xs text-gray-400">© {new Date().getFullYear()} MediNest. Built for a full-stack capstone demonstration.</footer>
      </div>
    </main>
  </div>;
}
