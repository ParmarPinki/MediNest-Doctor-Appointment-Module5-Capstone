import { HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function Brand({ compact = false, white = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group" aria-label="MediNest home">
      <span className={`flex items-center justify-center w-10 h-10 rounded-2xl shadow-sm ${white ? 'bg-white text-brand-700' : 'bg-brand-700 text-white'}`}>
        <HeartPulse size={23} strokeWidth={2.4} />
      </span>
      {!compact && <span className={`font-extrabold tracking-tight text-xl ${white ? 'text-white' : 'text-ink'}`}>Medi<span className={white ? 'text-brand-200' : 'text-brand-700'}>Nest</span><span className="text-brand-400">.</span></span>}
    </Link>
  );
}
