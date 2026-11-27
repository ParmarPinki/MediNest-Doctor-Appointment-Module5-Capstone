import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowRight, CheckCircle2, Eye, EyeOff, HeartPulse, LockKeyhole, Mail, Phone, ShieldCheck, UserRound } from 'lucide-react';
import Brand from '../components/Brand';
import { login, register } from '../features/auth/authSlice';
import { safeAuthDestination } from '../utils/doctorBooking';

export default function AuthPage({ mode }) {
  const signup = mode === 'signup';
  const dispatch = useDispatch(); const navigate = useNavigate(); const [searchParams] = useSearchParams();
  const next = safeAuthDestination(searchParams.get('next'));
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '' });
  const [show, setShow] = useState(false); const [busy, setBusy] = useState(false);
  const update = (event) => setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    if (signup && (form.fullName.trim().length < 2 || !/^\+?[0-9 ()-]{8,18}$/.test(form.phone))) return toast.error('Please enter your name and a valid phone number');
    if (signup && (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/[0-9]/.test(form.password))) return toast.error('Password must be 8+ characters with a letter and a number');
    setBusy(true);
    try {
      await dispatch(signup ? register(form) : login({ email: form.email, password: form.password })).unwrap();
      toast.success(signup ? 'Account created! Welcome to MediNest.' : 'Logged in successfully!');
      navigate(next, { replace: true });
    } catch (error) { toast.error(error); }
    finally { setBusy(false); }
  };
  return <div className="min-h-screen grid lg:grid-cols-2 bg-white">
    <section className="hidden lg:flex flex-col justify-between p-12 xl:p-16 bg-gradient-to-br from-brand-800 via-brand-700 to-purple-500 text-white relative overflow-hidden nice-grid">
      <Brand white />
      <div className="relative z-10"><span className="rounded-full border border-white/30 px-4 py-2 text-xs font-semibold inline-flex gap-2 items-center"><HeartPulse size={15} /> YOUR HEALTH COMPANION</span><h1 className="font-black text-5xl xl:text-6xl leading-[1.18] max-w-lg mt-8">Your care journey starts with a <span className="text-[#d5c3ff]">single step.</span></h1><p className="text-brand-100 text-lg max-w-md mt-7 leading-8">Manage appointments, upload reports, and stay connected to your care — all in one friendly space.</p><div className="flex items-center gap-4 bg-white/10 border border-white/20 rounded-2xl p-5 mt-12 max-w-md backdrop-blur"><div className="w-12 h-12 rounded-2xl bg-white/20 grid place-items-center"><ShieldCheck size={25} /></div><div><strong className="text-sm block">Secure patient access</strong><span className="text-xs text-brand-100">Your personal portal, made for you.</span></div></div></div>
      <p className="text-xs text-brand-200">© {new Date().getFullYear()} MediNest · Full-stack capstone</p>
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] border-[90px] border-white/10 rounded-full" />
    </section>
    <main className="flex flex-col items-center justify-center px-6 py-12 sm:p-12 relative">
      <Link to="/" className="lg:hidden absolute top-6 left-6"><Brand /></Link>
      <div className="w-full max-w-[450px] mt-12 lg:mt-0">
        <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 grid place-items-center mb-6"><UserRound size={29} /></div>
        <p className="eyebrow">PATIENT PORTAL</p><h2 className="text-3xl sm:text-4xl font-black text-ink mt-2">{signup ? 'Create your account' : 'Welcome back!'}</h2><p className="text-muted mt-3 mb-8 leading-7">{signup ? 'Just a few details and you’re ready to get started.' : 'Log in to pick up right where you left off.'}</p>
        <form className="flex flex-col gap-4" onSubmit={submit}>
          {signup && <label className="field"><span className="field-label">Full name</span><div className="relative"><UserRound className="absolute left-4 top-3.5 text-gray-400" size={19} /><input className="input pl-12" required minLength={2} maxLength={80} placeholder="Enter your full name" name="fullName" value={form.fullName} onChange={update} autoComplete="name" /></div></label>}
          <label className="field"><span className="field-label">Email address</span><div className="relative"><Mail className="absolute left-4 top-3.5 text-gray-400" size={19} /><input className="input pl-12" required type="email" placeholder="you@example.com" name="email" value={form.email} onChange={update} autoComplete="email" /></div></label>
          {signup && <label className="field"><span className="field-label">Contact number</span><div className="relative"><Phone className="absolute left-4 top-3.5 text-gray-400" size={19} /><input className="input pl-12" required type="tel" placeholder="+91 9876543210" name="phone" value={form.phone} onChange={update} autoComplete="tel" /></div></label>}
          <label className="field"><span className="field-label">Password</span><div className="relative"><LockKeyhole className="absolute left-4 top-3.5 text-gray-400" size={19} /><input className="input !pl-12 !pr-12" required minLength={signup ? 8 : 1} type={show ? 'text' : 'password'} placeholder={signup ? 'At least 8 characters' : 'Enter password'} name="password" value={form.password} onChange={update} autoComplete={signup ? 'new-password' : 'current-password'} /><button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-3 text-gray-400 hover:text-brand-700" aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={19} /> : <Eye size={19} />}</button></div></label>
          {signup && <p className="text-xs text-muted flex gap-2 items-start"><CheckCircle2 size={15} className="text-brand-700 shrink-0 mt-0.5" />Use a password with at least 8 characters, one letter and one number.</p>}
          <button disabled={busy} type="submit" className="btn-primary mt-3 !py-4 w-full">{busy ? 'Please wait...' : signup ? 'Create account' : 'Log in'} <ArrowRight size={18} /></button>
        </form>
        <p className="text-sm text-muted text-center mt-7">{signup ? 'Already have an account?' : 'New to MediNest?'} <Link className="font-extrabold text-brand-700 hover:underline" to={`${signup ? '/login' : '/signup'}${searchParams.has('next') && next !== '/dashboard' ? `?${new URLSearchParams({ next })}` : ''}`}>{signup ? 'Log in' : 'Create an account'}</Link></p>
        <div className="mt-10 text-xs text-muted text-center bg-brand-50 rounded-xl p-3 flex gap-2 justify-center items-center"><ShieldCheck size={16} className="text-brand-700" /> Protected with secure authentication</div>
      </div>
    </main>
  </div>;
}
