import { Link } from 'react-router-dom';
import { Activity, Flower2, FlaskConical, HeartPulse, Leaf, ScanLine, Smile, ArrowUpRight } from 'lucide-react';
import { bookingLinkForService } from '../utils/serviceBooking';

const icons = { 'heart-pulse': HeartPulse, 'scan-line': ScanLine, 'flask-conical': FlaskConical, 'flower-2': Flower2, leaf: Leaf, smile: Smile };
const tones = {
  lavender: 'bg-brand-100 text-brand-700', blue: 'bg-blue-100 text-blue-600',
  pink: 'bg-pink-100 text-pink-600', orange: 'bg-orange-100 text-orange-600', green: 'bg-emerald-100 text-emerald-600'
};

export default function ServiceCard({ service, guest = false }) {
  const Icon = icons[service.icon] || Activity;
  const destination = guest ? '/signup' : bookingLinkForService(service.name);
  return <Link
    to={destination}
    aria-label={guest ? `Sign up to explore ${service.name}` : `Explore appointment options for ${service.name}`}
    className="card p-6 group hover:-translate-y-1 transition-all duration-200 hover:shadow-glow h-full flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-300"
  >
    <div className="flex justify-between items-start gap-2">
      <span className={`w-14 h-14 rounded-2xl flex items-center justify-center ${tones[service.tone] || tones.lavender}`}><Icon size={28} strokeWidth={1.8} /></span>
      <ArrowUpRight size={19} className="text-gray-400 group-hover:text-brand-600 transition-colors" aria-hidden="true" />
    </div>
    <p className="text-xs uppercase tracking-wider text-brand-600 font-bold mt-6">{service.category}</p>
    <h3 className="text-lg text-ink font-bold mt-1">{service.name}</h3>
    <p className="text-sm text-muted mt-2 leading-relaxed">{service.description}</p>
    <span className="text-sm text-brand-700 font-bold mt-auto pt-6 inline-flex items-center gap-1">{guest ? 'Sign up to book' : 'Explore appointments'} <ArrowUpRight size={16} aria-hidden="true" /></span>
  </Link>;
}
