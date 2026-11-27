import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search, Stethoscope, UsersRound } from 'lucide-react';
import Brand from '../components/Brand';
import DoctorCard from '../components/DoctorCard';
import { loadDoctors } from '../features/catalog/catalogSlice';

export default function DoctorsPage({ standalone = false }) {
  const dispatch = useDispatch();
  const { doctors, doctorsStatus, doctorsError } = useSelector((state) => state.catalog);
  const { user } = useSelector((state) => state.auth);
  const [department, setDepartment] = useState('All departments');
  const [search, setSearch] = useState('');

  useEffect(() => { if (doctorsStatus === 'idle') dispatch(loadDoctors()); }, [dispatch, doctorsStatus]);
  const departments = useMemo(() => ['All departments', ...new Set(doctors.map((doctor) => doctor.department))].sort((a, b) => a === 'All departments' ? -1 : b === 'All departments' ? 1 : a.localeCompare(b)), [doctors]);
  const visible = useMemo(() => doctors.filter((doctor) => {
    const matchesDepartment = department === 'All departments' || doctor.department === department;
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || [doctor.name, doctor.specialty, doctor.department].some((value) => value.toLowerCase().includes(term));
    return matchesDepartment && matchesSearch;
  }), [doctors, department, search]);

  const directory = <>
    <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
      <div className="max-w-2xl">
        <p className="eyebrow">MEET THE SPECIALISTS</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-ink md:text-4xl">Our doctors</h1>
        <p className="mt-3 leading-7 text-muted">Find a specialist by name or department, then book an appointment in a few simple steps.</p>
      </div>
      <span className="inline-flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-bold text-brand-700"><UsersRound size={18} aria-hidden="true" /> {doctors.length} specialists</span>
    </div>

    <div className="card mb-7 grid gap-4 p-5 sm:grid-cols-[1fr_260px] sm:p-6">
      <label className="field">
        <span className="field-label">Search doctors</span>
        <span className="relative"><Search size={18} className="pointer-events-none absolute left-4 top-3.5 text-brand-600" aria-hidden="true" /><input type="search" className="input !pl-11" placeholder="Search by name, specialty or department" value={search} onChange={(event) => setSearch(event.target.value)} /></span>
      </label>
      <label className="field"><span className="field-label">Department</span><select className="input" value={department} onChange={(event) => setDepartment(event.target.value)}>{departments.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
    </div>

    {doctorsStatus === 'failed' && doctors.length === 0 ? <div role="alert" className="card p-8 text-center"><p className="font-semibold text-red-600">Unable to load doctors. {doctorsError}</p><button type="button" className="btn-secondary mt-4" onClick={() => dispatch(loadDoctors())}>Retry loading doctors</button></div>
      : (doctorsStatus === 'idle' || doctorsStatus === 'loading') && doctors.length === 0 ? <div role="status" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="card h-80 animate-pulse bg-brand-50" />)}</div>
      : visible.length ? <><p aria-live="polite" className="mb-4 text-sm text-muted">Showing <strong className="text-ink">{visible.length}</strong> of {doctors.length} specialists</p><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{visible.map((doctor) => <DoctorCard key={doctor._id} doctor={doctor} guest={!user} />)}</div></>
      : <div role="status" className="card py-14 px-6 text-center"><Stethoscope size={33} className="mx-auto text-brand-500" /><h2 className="mt-4 text-lg font-extrabold">No matching doctors</h2><p className="mt-2 text-sm text-muted">Try a different name or department.</p><button className="btn-secondary mt-5" type="button" onClick={() => { setDepartment('All departments'); setSearch(''); }}>Clear filters</button></div>}

    <p className="mt-8 text-xs text-muted">MediNest is a capstone demo. The listed doctors are sample records, not practitioners available for real medical consultations.</p>
  </>;

  if (!standalone) return directory;
  return <div className="min-h-screen bg-canvas">
    <header className="border-b border-gray-100 bg-white"><div className="mx-auto flex h-[79px] max-w-7xl items-center justify-between gap-3 px-5 md:px-9"><Brand /><nav className="flex items-center gap-3"><Link className="text-sm font-semibold text-brand-700 hover:underline" to="/"><span className="hidden sm:inline">Home</span><ArrowLeft className="sm:hidden" size={20} /></Link><Link className="btn-primary !px-4 !py-2.5" to={user ? '/dashboard' : '/login'}>{user ? 'Dashboard' : 'Log in'} <ArrowRight size={16} aria-hidden="true" /></Link></nav></div></header>
    <main className="mx-auto max-w-7xl px-5 py-11 md:px-9 md:py-16">{directory}</main>
  </div>;
}
