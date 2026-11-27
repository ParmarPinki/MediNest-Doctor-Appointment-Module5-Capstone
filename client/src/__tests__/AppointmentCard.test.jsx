import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import AppointmentCard from '../components/AppointmentCard';

describe('appointment card', () => {
  it('shows doctor, department, and booked status', () => {
    render(<AppointmentCard appointment={{ _id: 'a', doctor: { name: 'Dr. Aditi Sharma', specialty: 'Dental Surgeon', initials: 'AS' }, department: 'Dentistry', scheduledAt: '2029-04-05T09:00:00.000Z', status: 'booked', hasReport: false }} />);
    expect(screen.getByText('Dr. Aditi Sharma')).toBeInTheDocument();
    expect(screen.getByText('Dentistry')).toBeInTheDocument();
    expect(screen.getByText('Confirmed')).toBeInTheDocument();
  });
});
