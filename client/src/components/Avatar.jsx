import { initials } from '../utils/dates';
export default function Avatar({ name = '', image, size = 'md', className = '' }) {
  const dimensions = size === 'xl' ? 'w-24 h-24 text-2xl' : size === 'lg' ? 'w-14 h-14 text-lg' : 'w-10 h-10 text-sm';
  return <div className={`rounded-full overflow-hidden bg-gradient-to-br from-brand-200 to-purple-100 text-brand-800 font-extrabold flex-shrink-0 flex items-center justify-center ring-4 ring-white ${dimensions} ${className}`}>
    {image ? <img src={image} alt={`${name} profile`} className="w-full h-full object-cover" /> : <span>{initials(name) || 'P'}</span>}
  </div>;
}
