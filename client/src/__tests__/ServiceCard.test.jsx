import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

const service = { name: 'Ayurveda Treatment', category: 'Holistic Care', description: 'Wellness consultation', icon: 'leaf', tone: 'green' };

describe('service card navigation', () => {
  it('lets signed-in patients open booking with a matching department', () => {
    render(<MemoryRouter><ServiceCard service={service} /></MemoryRouter>);
    const link = screen.getByRole('link', { name: /explore appointment options for ayurveda treatment/i });
    expect(link.getAttribute('href')).toContain('/book?');
    expect(link.getAttribute('href')).toContain('department=Ayurveda');
  });

  it('directs guests to register', () => {
    render(<MemoryRouter><ServiceCard service={service} guest /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /sign up to explore ayurveda treatment/i })).toHaveAttribute('href', '/signup');
  });
});
