// Keep doctor IDs and departments in the URL so a card can prefill the booking form.
export function bookingLinkForDoctor(doctor) {
  const params = new URLSearchParams({ doctorId: String(doctor._id), department: doctor.department });
  return `/book?${params.toString()}`;
}

// Guests can sign up first without losing the specialist they originally selected.
export function signupLinkForBooking(bookingPath) {
  return `/signup?${new URLSearchParams({ next: bookingPath })}`;
}

// Only local booking routes may be used as post-login redirects. Never trust arbitrary URLs.
export function safeAuthDestination(value) {
  if (typeof value !== 'string' || !value.startsWith('/book') || value.startsWith('//') || value.includes('\\')) return '/dashboard';
  try {
    const parsed = new URL(value, 'https://medinest.invalid');
    if (parsed.pathname !== '/book' || parsed.origin !== 'https://medinest.invalid') return '/dashboard';
    return parsed.pathname + parsed.search;
  } catch {
    return '/dashboard';
  }
}
