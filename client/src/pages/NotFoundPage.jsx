import { Link } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';
import Brand from '../components/Brand';
export default function NotFoundPage() { return <div className="min-h-screen grid place-items-center p-7 bg-brand-50"><div className="text-center"><div className="flex justify-center mb-10"><Brand /></div><HeartPulse size={50} className="text-brand-600 mx-auto" /><h1 className="text-6xl font-black mt-6">404</h1><p className="font-semibold text-xl mt-4">We couldn't find that page.</p><p className="text-muted mt-2">The page might have moved or the URL could be incorrect.</p><Link to="/" className="btn-primary mt-7">Back to home</Link></div></div>; }
