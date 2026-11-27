import { format, isValid } from 'date-fns';

export function formatVisitDate(value) {
  const date = new Date(value);
  return isValid(date) ? format(date, 'dd MMM yyyy') : 'Unknown date';
}
export function formatVisitTime(value) {
  const date = new Date(value);
  return isValid(date) ? format(date, 'h:mm a') : '--';
}
export function dateInputMin() {
  const now = new Date();
  return format(now, 'yyyy-MM-dd');
}
export function isUpcoming(appointment) {
  return appointment.status === 'booked' && new Date(appointment.scheduledAt) > new Date();
}
export function initials(name = '') {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((n) => n[0].toUpperCase()).join('');
}
