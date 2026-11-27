import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { Camera, Check, LoaderCircle, ShieldCheck } from 'lucide-react';
import Avatar from './Avatar';
import { saveAvatar, saveProfile } from '../features/auth/authSlice';

const editable = ['fullName', 'phone', 'gender', 'dob', 'address', 'city', 'state', 'pincode'];
const makeForm = (user) => Object.fromEntries(editable.map((name) => [name, user?.[name] || '']));
export default function ProfileForm({ embedded = false }) {
  const { user, status } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [fields, setFields] = useState(() => makeForm(user));
  const [uploading, setUploading] = useState(false);
  useEffect(() => setFields(makeForm(user)), [user]);
  const handleSave = async (event) => {
    event.preventDefault();
    try { await dispatch(saveProfile(fields)).unwrap(); toast.success('Profile updated successfully'); }
    catch (error) { toast.error(error); }
  };
  const changeAvatar = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) return toast.error('Use JPG, PNG or WebP (max 2 MB)');
    setUploading(true);
    try { await dispatch(saveAvatar(file)).unwrap(); toast.success('Profile photo updated'); }
    catch (error) { toast.error(error); }
    finally { setUploading(false); event.target.value = ''; }
  };
  const input = (name, label, props = {}) => <label className="field" key={name}><span className="field-label">{label}</span><input className="input" value={fields[name]} onChange={(e) => setFields({ ...fields, [name]: e.target.value })} name={name} {...props} /></label>;
  return <section className={`card ${embedded ? 'p-5 md:p-7' : 'p-6 md:p-9'}`}>
    <div className="flex flex-wrap gap-5 items-center justify-between mb-8">
      <div className="flex items-center gap-4"><div className="relative"><Avatar name={user?.fullName} image={user?.avatar} size="xl" /><label title="Upload profile picture" className="absolute -bottom-1 -right-1 cursor-pointer rounded-full bg-brand-700 text-white p-2 ring-2 ring-white hover:bg-brand-800"><Camera size={15} /><input aria-label="Upload profile picture" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={changeAvatar} disabled={uploading} /></label></div><div><h2 className="text-xl font-bold text-ink">Personal details</h2><p className="text-sm text-muted mt-1">{uploading ? 'Uploading photo...' : 'Keep your information up to date'}</p></div></div>
      <span className="flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-700 font-semibold rounded-full px-3 py-2"><ShieldCheck size={15} /> Patient Account</span>
    </div>
    <form onSubmit={handleSave}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {input('fullName', 'Full name *', { required: true, minLength: 2, maxLength: 80, placeholder: 'Full name' })}
        <label className="field"><span className="field-label">Email address</span><input className="input !bg-gray-50 text-gray-400" readOnly value={user?.email || ''} /><span className="text-[11px] text-muted">Email is used to sign in and cannot be changed here.</span></label>
        {input('phone', 'Contact number *', { required: true, minLength: 8, maxLength: 18, placeholder: '+91 9876543210' })}
        <label className="field"><span className="field-label">Gender</span><select className="input" value={fields.gender} onChange={(e) => setFields({ ...fields, gender: e.target.value })}><option value="">Select gender</option>{['Female', 'Male', 'Other', 'Prefer not to say'].map((v) => <option key={v}>{v}</option>)}</select></label>
        {input('dob', 'Date of birth', { type: 'date', max: new Date().toISOString().slice(0, 10) })}
        {input('address', 'Street address', { placeholder: 'Street / apartment', maxLength: 200 })}
        {input('city', 'City', { placeholder: 'City', maxLength: 60 })}
        {input('state', 'State', { placeholder: 'State', maxLength: 60 })}
        {input('pincode', 'Postal code', { placeholder: 'Postal code', maxLength: 12 })}
      </div>
      <div className="flex justify-end mt-7 pt-5 border-t border-gray-100"><button className="btn-primary" type="submit" disabled={status === 'loading'}>{status === 'loading' ? <LoaderCircle size={18} className="animate-spin" /> : <Check size={18} />} Save changes</button></div>
    </form>
  </section>;
}
