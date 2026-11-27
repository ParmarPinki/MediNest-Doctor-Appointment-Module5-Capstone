import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse, LoaderCircle } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import FAQ from '../components/FAQ';
import SectionHeader from '../components/SectionHeader';
import { loadServices } from '../features/catalog/catalogSlice';

export default function ServicesPage() {
  const dispatch = useDispatch();
  const { services, status, error } = useSelector((s) => s.catalog);
  useEffect(() => { dispatch(loadServices()); }, [dispatch]);
  return <><div className="mb-8"><p className="eyebrow">OUR CARE OFFERINGS</p><h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2">Medical services</h1><p className="text-muted mt-2">Explore our range of care options, from everyday wellness to specialist support.</p></div>
    {status === 'loading' && !services.length ? <div className="py-16 flex items-center gap-3 justify-center text-brand-700"><LoaderCircle className="animate-spin" /> Loading services...</div> : status === 'failed' ? <div role="alert" className="card p-6 text-red-600">{error} <button className="underline ml-2" onClick={() => dispatch(loadServices())}>Retry</button></div> : <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">{services.map((service) => <ServiceCard key={service._id} service={service} />)}</div>}
    <div className="mt-10 flex flex-wrap gap-5 items-center justify-between rounded-[26px] bg-gradient-to-r from-brand-800 to-brand-600 p-7 md:p-10 text-white"><div className="flex items-center gap-4"><span className="w-14 h-14 rounded-2xl bg-white/20 grid place-items-center"><HeartPulse size={28} /></span><div><h2 className="font-extrabold text-xl">Need to speak with a specialist?</h2><p className="text-sm text-brand-100 mt-1">Book a convenient appointment for your care.</p></div></div><Link to="/book" className="bg-white text-brand-800 rounded-xl px-5 py-3 text-sm font-bold inline-flex items-center gap-2 hover:bg-brand-50">Book now <ArrowRight size={17} /></Link></div>
    <div className="mt-14"><SectionHeader eyebrow="QUICK ANSWERS" title="Frequently asked questions" /><FAQ /></div>
  </>;
}
