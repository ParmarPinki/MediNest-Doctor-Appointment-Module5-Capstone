// Match the public service catalog to the available consultation departments.
// Lab tests do not have a dedicated bookable department in this demo.
const serviceDepartments = {
  'Regular Healthcare Package': 'General Medicine',
  'CT-Scan & X-Ray': 'Radiology',
  'Gynae Health': 'Gynecology',
  'Ayurveda Treatment': 'Ayurveda',
  'Dental Checkup': 'Dentistry'
};

export function departmentForService(serviceName) {
  return serviceDepartments[serviceName] || '';
}

export function bookingLinkForService(serviceName) {
  const params = new URLSearchParams({ service: serviceName });
  const department = departmentForService(serviceName);
  if (department) params.set('department', department);
  return `/book?${params.toString()}`;
}
