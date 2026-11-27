import { ShieldCheck } from 'lucide-react';
import ProfileForm from '../components/ProfileForm';
export default function ProfilePage() {
  return <><div className="mb-7"><p className="eyebrow">ACCOUNT DETAILS</p><h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2">My profile</h1><p className="text-muted mt-2">Your health journey, your details. Manage the information shown on your patient profile.</p></div><div className="max-w-4xl"><ProfileForm /><div className="flex gap-3 items-start text-xs text-muted mt-5 px-1"><ShieldCheck size={18} className="shrink-0 text-brand-700" /><p>Your profile is only accessible after you log in. Do not upload confidential medical data to a public demo deployment.</p></div></div></>;
}
