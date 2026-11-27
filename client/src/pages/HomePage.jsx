import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, CheckCircle2, Clock3, Heart, HeartPulse, Menu, MessageCircleHeart, ShieldCheck, Sparkles, Star, Stethoscope, UserRound, UsersRound } from 'lucide-react';
import { FaUserDoctor } from 'react-icons/fa6';
import Brand from '../components/Brand';
import FAQ from '../components/FAQ';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';
import SectionHeader from '../components/SectionHeader';
import { loadDoctors, loadServices } from '../features/catalog/catalogSlice';

export default function HomePage() {
  const dispatch = useDispatch();
  const { services, doctors, doctorsStatus, doctorsError } = useSelector((state) => state.catalog);
  const { user } = useSelector((state) => state.auth);
  const rail = useRef(null);
  useEffect(() => { dispatch(loadServices()); dispatch(loadDoctors()); }, [dispatch]);
  const scroll = (dir) => rail.current?.scrollBy({ left: dir * 330, behavior: 'smooth' });
  return <div className="bg-white min-h-screen overflow-x-hidden">
    <header className="h-[79px] flex items-center justify-between gap-4 max-w-7xl mx-auto px-5 md:px-9">
      <Brand />
      <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-gray-600"><a href="#why" className="hover:text-brand-700">Why MediNest</a><a href="#services" className="hover:text-brand-700">Services</a><Link to={user ? "/dashboard/doctors" : "/doctors"} className="hover:text-brand-700">Doctors</Link><a href="#faq" className="hover:text-brand-700">FAQs</a></nav>
      <div className="flex items-center gap-2 sm:gap-4"><Link to={user ? '/dashboard' : '/login'} className="text-sm font-bold text-brand-700 hover:text-brand-800">{user ? 'Dashboard' : 'Log in'}</Link><Link to={user ? '/book' : '/signup'} className="btn-primary !py-2.5 !px-4 sm:!px-5">{user ? 'Book now' : 'Get started'} <ArrowUpRight size={16} /></Link></div>
    </header>

    <section className="relative bg-[#f7f5ff] overflow-hidden">
      <div className="absolute -top-36 -right-36 w-[500px] h-[500px] rounded-full bg-brand-200/60 blur-3xl" />
      <div className="max-w-7xl mx-auto px-5 md:px-9 py-16 md:py-24 grid md:grid-cols-[1.05fr_.95fr] gap-10 md:gap-8 items-center relative">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 bg-white border border-brand-100 text-brand-700 font-bold rounded-full px-4 py-2 text-xs shadow-sm"><Sparkles size={14} /> Your health. Our priority.</span>
          <h1 className="text-[43px] sm:text-5xl lg:text-[64px] leading-[1.12] tracking-tight font-black mt-7 text-ink">Care that feels <span className="text-brand-700">closer,</span> every day.</h1>
          <p className="mt-6 text-base md:text-lg text-[#666c86] leading-8 max-w-lg">Book appointments with specialists, manage your visits, and keep your care journey in one easy place.</p>
          <div className="flex flex-wrap gap-3 mt-8"><Link className="btn-primary !px-7 !py-3.5" to={user ? '/book' : '/signup'}>Book an appointment <ArrowRight size={18} /></Link><a href="#services" className="btn-outline !px-6 !py-3.5">Explore services</a></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-10 text-sm font-semibold text-[#5c6179]"><span className="flex gap-2 items-center"><CheckCircle2 size={18} className="text-brand-600" /> Easy online booking</span><span className="flex gap-2 items-center"><CheckCircle2 size={18} className="text-brand-600" /> Secure patient portal</span></div>
        </div>
        <div className="relative min-h-[430px] sm:min-h-[490px] flex items-center justify-center" aria-label="Illustration of a MediNest patient appointment card">
          <div className="w-[94%] max-w-[490px] aspect-square rounded-[52px] bg-gradient-to-br from-brand-500 to-brand-800 rotate-6 absolute shadow-glow nice-grid" />
          <div className="relative -rotate-2 w-[84%] max-w-[420px] bg-white rounded-[32px] p-5 sm:p-7 shadow-[0_28px_65px_rgba(29,24,65,.2)]">
            <div className="flex items-center justify-between"><span className="font-extrabold text-ink text-lg">Your next visit</span><span className="rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold px-3 py-1.5 flex gap-1 items-center"><Check size={12} /> Confirmed</span></div>
            <div className="flex gap-4 items-center mt-7"><div className="bg-gradient-to-br from-purple-200 to-brand-50 rounded-3xl w-24 h-24 grid place-items-center text-brand-700"><FaUserDoctor size={45} /></div><div><p className="text-xs font-bold text-brand-600">GENERAL MEDICINE</p><h3 className="text-xl font-extrabold text-ink mt-1">Dr. Rohan Mehta</h3><p className="text-sm text-muted mt-1">General Physician</p><p className="flex items-center gap-1 text-sm text-amber-500 mt-2"><Star size={14} fill="currentColor" /> Patient care made simple</p></div></div>
            <div className="border-t border-dashed border-gray-200 mt-7 pt-5 grid grid-cols-2 gap-3"><div className="bg-brand-50 rounded-2xl p-3"><p className="text-xs text-muted">Select date</p><p className="text-sm font-bold mt-1 flex items-center gap-1.5"><CalendarDays size={14} className="text-brand-700" /> Your date</p></div><div className="bg-brand-50 rounded-2xl p-3"><p className="text-xs text-muted">Select time</p><p className="text-sm font-bold mt-1 flex items-center gap-1.5"><Clock3 size={14} className="text-brand-700" /> Your time</p></div></div>
            <div className="mt-5 w-full bg-brand-700 text-white font-bold rounded-xl text-center py-3 text-sm">Appointment management</div>
          </div>
          <div className="floating absolute -bottom-0 left-0 sm:left-2 rounded-2xl bg-white shadow-glow px-4 py-3 flex items-center gap-3 rotate-3"><span className="w-11 h-11 rounded-2xl bg-green-100 grid place-items-center text-green-600"><HeartPulse size={22} /></span><span><strong className="block text-sm">Everything in one place</strong><span className="block text-xs text-muted">Simple, quick & convenient</span></span></div>
        </div>
      </div>
    </section>

    <section id="why" className="max-w-7xl mx-auto px-5 md:px-9 py-20">
      <SectionHeader eyebrow="WHY CHOOSE US" title="A better way to manage your care" subtitle="From finding the right specialist to keeping track of your appointment, we've made the process simple." center />
      <div className="grid md:grid-cols-3 gap-5 mt-10">
        {[
          { icon: CalendarDays, title: 'Book in minutes', desc: 'Choose a specialist and convenient time without complicated steps.', color: 'text-brand-700 bg-brand-100' },
          { icon: UserRound, title: 'Your own patient space', desc: 'Manage profile details, review visits, and keep everything organized.', color: 'text-blue-700 bg-blue-100' },
          { icon: ShieldCheck, title: 'Private and protected', desc: 'Account authentication and access controls help protect your information.', color: 'text-emerald-700 bg-emerald-100' }
        ].map(({ icon: Icon, title, desc, color }) => <div key={title} className="rounded-3xl bg-[#faf9ff] border border-brand-50 p-8"><span className={`w-14 h-14 rounded-2xl grid place-items-center ${color}`}><Icon size={26} /></span><h3 className="text-lg font-bold mt-6">{title}</h3><p className="text-sm text-muted leading-7 mt-3">{desc}</p></div>)}
      </div>
    </section>

    <section id="doctors" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-9">
        <SectionHeader eyebrow="MEET OUR DOCTORS" title="Find the right specialist for you" subtitle="Explore our sample doctor directory and choose the specialist who fits your care needs.">
          <Link className="btn-secondary" to={user ? '/dashboard/doctors' : '/doctors'}>View all doctors <ArrowRight size={17} aria-hidden="true" /></Link>
        </SectionHeader>
        {doctorsStatus === 'failed' && doctors.length === 0 ? <div role="alert" className="card p-6 text-sm text-red-600">Unable to load doctors: {doctorsError} <button type="button" className="ml-2 font-bold underline" onClick={() => dispatch(loadDoctors())}>Retry</button></div>
          : doctors.length ? <div className="grid gap-5 md:grid-cols-3">{doctors.slice(0, 3).map((doctor) => <DoctorCard key={doctor._id} doctor={doctor} guest={!user} />)}</div>
          : doctorsStatus === 'succeeded' ? <p role="status" className="card p-6 text-sm text-muted">No doctors are available in the demo directory yet.</p>
          : <div role="status" className="grid gap-5 md:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="card h-80 animate-pulse bg-brand-50" />)}</div>}
        <p className="mt-6 text-xs text-muted">Sample doctor profiles for an educational demonstration, not live clinical availability.</p>
      </div>
    </section>

    <section id="services" className="bg-[#fafaff] py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-9">
        <SectionHeader eyebrow="EXPLORE OUR SERVICES" title="Thoughtful care for every need" subtitle="Browse a wide range of medical services available through our clinic portal.">
          <div className="flex gap-2"><button aria-label="Previous services" type="button" className="icon-button !bg-white border border-gray-100" onClick={() => scroll(-1)}><ArrowLeft size={19} /></button><button aria-label="Next services" type="button" className="icon-button !bg-white border border-gray-100" onClick={() => scroll(1)}><ArrowRight size={19} /></button></div>
        </SectionHeader>
        <div ref={rail} className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {services.length ? services.map((service) => <div key={service._id} className="min-w-[275px] w-[300px] snap-start"><ServiceCard service={service} guest={!user} /></div>) : <p className="text-sm text-muted">Our service catalog will appear here when the API is connected.</p>}
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-5 md:px-9 py-20"><div className="rounded-[36px] overflow-hidden bg-gradient-to-r from-brand-800 to-brand-600 p-8 sm:p-12 lg:p-16 flex flex-col md:flex-row gap-10 items-center justify-between nice-grid"><div className="max-w-xl"><p className="text-brand-200 text-xs font-bold tracking-widest">READY TO BEGIN?</p><h2 className="text-white font-black tracking-tight text-3xl sm:text-4xl mt-3">Your next healthy step starts here.</h2><p className="text-brand-100 mt-4 leading-7">Join MediNest and make managing your appointments a little easier.</p></div><Link to={user ? '/book' : '/signup'} className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-4 bg-white text-brand-800 font-extrabold rounded-xl hover:bg-brand-50">{user ? 'Book an appointment' : 'Create an account'} <ArrowRight size={18} /></Link></div></section>

    <section id="faq" className="bg-[#fafaff] py-20 px-5"><SectionHeader eyebrow="HAVE QUESTIONS?" title="Frequently asked questions" subtitle="Everything you need to know before your first booking." center /><FAQ /></section>
    <footer className="bg-white border-t border-gray-100"><div className="max-w-7xl mx-auto px-5 md:px-9 py-10 flex flex-wrap justify-between items-center gap-6"><Brand /><p className="text-xs text-muted">© {new Date().getFullYear()} MediNest. Capstone demo, not medical advice or an operating clinic.</p><a href="#" className="text-sm font-bold text-brand-700">Back to top ↑</a></div></footer>
  </div>;
}
