import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CalendarDays, CalendarPlus2, CheckCircle2, Clock3, FileText, HeartPulse, LoaderCircle, ShieldCheck, Stethoscope, UploadCloud, X } from 'lucide-react';
import { loadDoctors } from '../features/catalog/catalogSlice';
import { bookAppointment } from '../features/appointments/appointmentSlice';
import { dateInputMin } from '../utils/dates';

export default function BookPage() {
  const dispatch = useDispatch(); const navigate = useNavigate(); const [searchParams] = useSearchParams();
  const selectedService = searchParams.get('service') || '';
  const requestedDepartment = searchParams.get('department') || '';
  const requestedDoctorId = searchParams.get('doctorId') || '';
  const { doctors, doctorsStatus } = useSelector((s) => s.catalog);
  const { user } = useSelector((s) => s.auth);
  const { booking } = useSelector((s) => s.appointments);
  const [department, setDepartment] = useState(requestedDepartment);
  const [form, setForm] = useState({ doctorId: '', date: '', time: '', comments: '' });
  const [report, setReport] = useState(null);
  useEffect(() => { if (doctorsStatus === 'idle') dispatch(loadDoctors()); }, [dispatch, doctorsStatus]);
  useEffect(() => {
    if (!requestedDoctorId) {
      setDepartment(requestedDepartment);
      setForm((current) => ({ ...current, doctorId: '' }));
      return;
    }
    // Wait for doctor records, then verify the ID against the real catalog.
    if (doctorsStatus !== 'succeeded') return;
    const matched = doctors.find((item) => item._id === requestedDoctorId);
    if (!matched || (requestedDepartment && requestedDepartment !== matched.department)) {
      setDepartment(requestedDepartment);
      setForm((current) => ({ ...current, doctorId: '' }));
      return;
    }
    setDepartment(matched.department);
    setForm((current) => ({ ...current, doctorId: matched._id }));
  }, [requestedDoctorId, requestedDepartment, doctorsStatus, doctors]);
  const departments = useMemo(() => [...new Set(doctors.map((doctor) => doctor.department))].sort(), [doctors]);
  const filtered = doctors.filter((doctor) => doctor.department === department);
  const doctor = doctors.find((d) => d._id === form.doctorId);
  const submit = async (event) => {
    event.preventDefault();
    if (!form.doctorId || !form.date || !form.time) return toast.error('Complete all required fields');
    // Interpret the chosen date/time in the patient's local timezone, then send UTC.
    const date = new Date(`${form.date}T${form.time}:00`);
    if (Number.isNaN(date.getTime()) || date.getTime() - Date.now() < 30 * 60 * 1000 || date.getTime() - Date.now() > 366 * 24 * 60 * 60 * 1000)
      return toast.error('Choose a future time between 30 minutes and one year from now');
    const body = new FormData();
    body.append('doctorId', form.doctorId);
    body.append('scheduledAt', date.toISOString());
    // Keep the service context attached to the appointment for the doctor.
    const note = selectedService ? `Service of interest: ${selectedService}\n${form.comments.trim()}` : form.comments.trim();
    body.append('comments', note.slice(0, 1000).trim());
    if (report) body.append('report', report);
    try { await dispatch(bookAppointment(body)).unwrap(); toast.success('Your appointment is confirmed!'); navigate('/appointments'); }
    catch (error) { toast.error(error); }
  };
  const selectReport = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['application/pdf', 'image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return toast.error('Upload a PDF, JPG, PNG, or WebP file');
    if (file.size > 3 * 1024 * 1024) return toast.error('Report must be smaller than 3 MB');
    setReport(file);
  };
  return <><div className="mb-8"><p className="eyebrow">LET'S GET YOU BOOKED</p><h1 className="text-3xl md:text-4xl font-black tracking-tight mt-2">Book an appointment</h1><p className="text-muted mt-2">Choose your specialist, preferred day and time, and we'll take care of the rest.</p><Link to={user ? '/dashboard/doctors' : '/doctors'} className="mt-3 inline-flex text-sm font-bold text-brand-700 hover:underline">Browse all doctors</Link></div>
    {requestedDoctorId && doctorsStatus === 'succeeded' && !doctors.some((item) => item._id === requestedDoctorId && (!requestedDepartment || item.department === requestedDepartment)) && <p role="alert" className="mb-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">That doctor is not currently in the directory. Please choose another specialist below.</p>}
    {selectedService && <div role="status" className="mb-6 rounded-2xl border border-brand-100 bg-brand-50 px-5 py-4 text-sm text-ink"><strong>Selected service:</strong> {selectedService}. Choose a doctor for a consultation. Some diagnostic tests require separate scheduling; booking a consultation does not book the test itself.</div>}
    <div className="grid lg:grid-cols-[1.5fr_.85fr] gap-7 items-start">
      <form onSubmit={submit} className="card p-6 sm:p-9 space-y-7">
        <div className="flex items-center gap-3"><span className="w-11 h-11 bg-brand-100 text-brand-700 rounded-xl grid place-items-center"><CalendarPlus2 size={23} /></span><div><h2 className="font-bold text-lg">Appointment details</h2><p className="text-xs text-muted mt-1">Fields marked * are required</p></div></div>
        <div className="grid sm:grid-cols-2 gap-5">
          <label className="field"><span className="field-label">Appointment date *</span><div className="relative"><CalendarDays size={18} className="absolute top-3.5 left-3.5 text-brand-600" /><input className="input !pl-11" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} min={dateInputMin()} required /></div></label>
          <label className="field"><span className="field-label">Preferred time *</span><div className="relative"><Clock3 size={18} className="absolute top-3.5 left-3.5 text-brand-600" /><input className="input !pl-11" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required /></div></label>
          <label className="field"><span className="field-label">Department *</span><select className="input" value={department} onChange={(e) => { setDepartment(e.target.value); setForm({ ...form, doctorId: '' }); }} required><option value="">Select department</option>{departments.map((d) => <option key={d} value={d}>{d}</option>)}</select></label>
          <label className="field"><span className="field-label">Doctor *</span><select className="input" value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} required disabled={!department}><option value="">{department ? 'Select specialist' : 'Select department first'}</option>{filtered.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}</select></label>
        </div>
        {doctorsStatus === 'failed' && <p role="alert" className="text-sm text-red-500">Could not load doctors. Check the backend. <button type="button" className="font-bold underline" onClick={() => dispatch(loadDoctors())}>Try again</button></p>}
        {doctor && <div className="flex items-center gap-3 border border-brand-100 bg-brand-50 rounded-2xl p-4"><span className="rounded-xl w-12 h-12 grid place-items-center text-brand-700 font-bold" style={{ background: doctor.color }}>{doctor.initials}</span><div><strong className="text-sm block">{doctor.name}</strong><span className="text-xs text-muted">{doctor.specialty} · {doctor.experience} years experience</span></div><CheckCircle2 className="text-brand-600 ml-auto" size={20} /></div>}
        <label className="field"><span className="field-label">Additional comments (optional)</span><textarea className="input resize-y min-h-[122px]" maxLength={1000} placeholder="Tell the doctor briefly about your concern or symptoms..." value={form.comments} onChange={(e) => setForm({ ...form, comments: e.target.value })} /><span className="self-end text-[11px] text-muted">{form.comments.length}/1000</span></label>
        <div><p className="field-label mb-2">Upload reports (optional)</p><label className="border-2 border-dashed border-brand-200 bg-brand-50/30 rounded-2xl p-6 flex flex-col items-center gap-2 text-center cursor-pointer hover:bg-brand-50 transition"><UploadCloud className="text-brand-600" size={30} /><span className="text-sm font-semibold text-ink">Click to upload a medical report</span><span className="text-xs text-muted">PDF, JPG, PNG or WebP · Up to 3 MB</span><input aria-label="Upload report" className="sr-only" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" onChange={selectReport} /></label>{report && <div className="mt-3 flex items-center gap-2 border border-gray-100 rounded-xl px-3 py-3 text-sm text-gray-700"><FileText size={18} className="text-brand-700" /><span className="truncate flex-1">{report.name}</span><button type="button" aria-label="Remove report" onClick={() => setReport(null)} className="text-gray-400 hover:text-red-500"><X size={16} /></button></div>}</div>
        <div className="border-t border-gray-100 pt-6 flex flex-wrap items-center justify-between gap-4"><span className="text-xs text-muted flex gap-2 items-center"><ShieldCheck size={17} className="text-brand-700" /> Your booking is saved securely.</span><button disabled={booking === 'loading'} className="btn-primary !px-8 !py-3.5" type="submit">{booking === 'loading' ? <LoaderCircle size={18} className="animate-spin" /> : <CheckCircle2 size={18} />} Confirm appointment</button></div>
      </form>
      <div className="space-y-5"><div className="bg-gradient-to-br from-brand-800 to-brand-600 rounded-[26px] p-7 text-white overflow-hidden relative"><span className="w-12 h-12 rounded-xl bg-white/15 grid place-items-center"><HeartPulse size={26} /></span><h3 className="font-extrabold text-2xl mt-5">We're here for you.</h3><p className="text-brand-100 text-sm leading-7 mt-3">Your health matters. Let us help you take the next step toward feeling better.</p><div className="absolute -bottom-20 -right-14 w-56 h-56 rounded-full border-[40px] border-white/10" /></div>
      <div className="card p-6"><h3 className="font-bold text-lg">What happens next?</h3><div className="mt-5 space-y-5">{[
        ['1', 'Select your visit', 'Choose the department, doctor and date that suit you.'],
        ['2', 'Confirm your booking', 'Your appointment will be saved to your account.'],
        ['3', 'Track it anytime', 'View or cancel future bookings in My appointments.']
      ].map(([number, title, text]) => <div key={number} className="flex items-start gap-3"><span className="w-8 h-8 flex-shrink-0 rounded-full bg-brand-100 text-brand-700 text-sm font-bold grid place-items-center">{number}</span><div><h4 className="font-semibold text-sm">{title}</h4><p className="text-muted text-xs leading-5 mt-1">{text}</p></div></div>)}</div></div></div>
    </div>
  </>;
}
