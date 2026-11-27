import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { bookingLinkForDoctor, safeAuthDestination } from '../utils/doctorBooking';

const doctor = { _id: '507f1f77bcf86cd799439011', name: 'Dr. Arjun Gupta', department: 'Cardiology', specialty: 'Cardiologist', experience: 14, initials: 'AG', color: '#d1fae5' };

describe('DoctorCard', () => {
  it('links directly to a booking with the doctor and department preselected', () => {
    render(<MemoryRouter><DoctorCard doctor={doctor} /></MemoryRouter>);
    const link = screen.getByRole('link', { name: /book appointment with dr. arjun gupta/i });
    const href = link.getAttribute('href');
    expect(href).toContain('/book?');
    expect(href).toContain('doctorId=507f1f77bcf86cd799439011');
    expect(href).toContain('department=Cardiology');
    expect(screen.getByText('14 years')).toBeInTheDocument();
  });

  it('sends guests to registration and retains the selected doctor', () => {
    render(<MemoryRouter><DoctorCard doctor={doctor} guest /></MemoryRouter>);
    const href = screen.getByRole('link', { name: /book appointment with dr. arjun gupta/i }).getAttribute('href');
    expect(href.startsWith('/signup?next=')).toBe(true);
    expect(new URLSearchParams(href.split('?')[1]).get('next')).toBe(bookingLinkForDoctor(doctor));
  });
});

describe('safeAuthDestination', () => {
  it('permits valid local booking destinations', () => {
    expect(safeAuthDestination(bookingLinkForDoctor(doctor))).toBe(bookingLinkForDoctor(doctor));
  });
  it('rejects unsafe and unrelated redirect destinations', () => {
    for (const value of ['https://example.com', '//example.com', '/dashboard', '/booking', '/book\\evil', '/book/other']) {
      expect(safeAuthDestination(value)).toBe('/dashboard');
    }
  });
});
