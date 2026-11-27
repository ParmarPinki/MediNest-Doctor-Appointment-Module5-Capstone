import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FAQ from '../components/FAQ';

describe('FAQ accordion', () => {
  it('opens and collapses answers when clicked', async () => {
    const user = userEvent.setup();
    render(<FAQ />);
    const booking = screen.getByRole('button', { name: 'How can I book an appointment?' });
    expect(booking).toHaveAttribute('aria-expanded', 'true');
    const upload = screen.getByRole('button', { name: 'Can I upload a medical report?' });
    await user.click(upload);
    expect(upload).toHaveAttribute('aria-expanded', 'true');
    expect(booking).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText(/you can attach a PDF/i)).toBeInTheDocument();
  });
});
