import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import catalogReducer from '../features/catalog/catalogSlice';
import DoctorsPage from '../pages/DoctorsPage';

const doctors = [
  { _id: '1', name: 'Dr. Arjun Gupta', department: 'Cardiology', specialty: 'Cardiologist', experience: 14, initials: 'AG' },
  { _id: '2', name: 'Dr. Aditi Sharma', department: 'Dentistry', specialty: 'Dental Surgeon', experience: 8, initials: 'AS' }
];
function setup() {
  const store = configureStore({
    reducer: { catalog: catalogReducer, auth: (state = { user: { fullName: 'Test Patient' } }) => state },
    preloadedState: { catalog: { services: [], doctors, status: 'succeeded', doctorsStatus: 'succeeded', doctorsError: null, error: null } }
  });
  return render(<Provider store={store}><MemoryRouter><DoctorsPage /></MemoryRouter></Provider>);
}

describe('DoctorsPage', () => {
  it('lists doctors from the catalog and filters by department', async () => {
    const user = userEvent.setup();
    setup();
    expect(screen.getByText('Dr. Arjun Gupta')).toBeInTheDocument();
    expect(screen.getByText('Dr. Aditi Sharma')).toBeInTheDocument();
    await user.selectOptions(screen.getByRole('combobox', { name: /department/i }), 'Dentistry');
    expect(screen.queryByText('Dr. Arjun Gupta')).not.toBeInTheDocument();
    expect(screen.getByText('Dr. Aditi Sharma')).toBeInTheDocument();
  });

  it('filters by name and can clear filters', async () => {
    const user = userEvent.setup();
    setup();
    await user.type(screen.getByRole('searchbox', { name: /search doctors/i }), 'nonexistent');
    expect(screen.getByText('No matching doctors')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByText('Dr. Arjun Gupta')).toBeInTheDocument();
  });
});
