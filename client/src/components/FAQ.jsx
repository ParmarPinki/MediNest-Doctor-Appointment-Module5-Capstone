import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
const questions = [
  { q: 'How can I book an appointment?', a: 'Create a patient account, choose Book appointment, select a department and doctor, pick your date and time, then confirm. You can see the booking under My appointments.' },
  { q: 'Can I upload a medical report?', a: 'Yes. You can attach a PDF, JPG, PNG or WebP file up to 3 MB when you book. It remains accessible only through your authenticated account.' },
  { q: 'Can I cancel or change my appointment?', a: 'You can cancel an upcoming booking from My appointments. To choose a different time, cancel the original booking and create a new one.' },
  { q: 'Is my account information secure?', a: 'Passwords are hashed on the server. Your appointment details require authentication, and your reports are only accessible through your account. This is a demo project, not a clinical system.' }
];
export default function FAQ() {
  const [opened, setOpened] = useState(0);
  return <div className="max-w-3xl mx-auto divide-y divide-gray-100 border border-gray-100 rounded-3xl overflow-hidden bg-white shadow-card">
    {questions.map((item, index) => <div key={item.q}>
      <button type="button" className="w-full px-6 md:px-8 py-5 text-left flex items-center justify-between gap-4 font-semibold text-ink hover:bg-brand-50/50" aria-expanded={opened === index} onClick={() => setOpened(opened === index ? -1 : index)}>
        <span>{item.q}</span>{opened === index ? <Minus size={19} className="text-brand-700 flex-shrink-0" /> : <Plus size={19} className="text-brand-700 flex-shrink-0" />}
      </button>
      {opened === index && <p className="px-6 md:px-8 pb-6 text-sm leading-7 text-muted">{item.a}</p>}
    </div>)}
  </div>;
}
