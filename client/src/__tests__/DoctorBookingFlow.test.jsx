import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import catalogReducer from '../features/catalog/catalogSlice';
import BookPage from '../pages/BookPage';

const doctor = { _id: '507f1f77bcf86cd799439011', name: 'Dr. Arjun Gupta', department: 'Cardiology', specialty: 'Cardiologist', experience: 14, initials: 'AG' };

function setup(path) {
  const store = configureStore({
    reducer: {
      catalog: catalogReducer,
      auth: (state = { user: { fullName: 'Test Patient' } }) => state,
      appointments: (state = { booking: 'idle' }) => state
    },
    preloadedState: {
      catalog: { services: [], doctors: [doctor], status: 'succeeded', doctorsStatus: 'succeeded', doctorsError: null, error: null }
    }
  });
  return render(<Provider store={store}><MemoryRouter initialEntries={[path]}><Routes><Route path="/book" element={<BookPage />} /></Routes></MemoryRouter></Provider>);
}

describe('booking navigation from the doctors directory', () => {
  it('prefills both department and doctor from a valid doctor ID', async () => {
    setup('/book?doctorId=507f1f77bcf86cd799439011&department=Cardiology');
    expect(await screen.findByRole('combobox', { name: /^Department/i })).toHaveValue('Cardiology');
    expect(screen.getByRole('combobox', { name: /^Doctor/i })).toHaveValue('507f1f77bcf86cd799439011');
  });

  it('does not preselect an unknown doctor', async () => {
    setup('/book?doctorId=not-a-real-id&department=Cardiology');
    expect(await screen.findByRole('alert')).toHaveTextContent(/not currently in the directory/i);
    expect(screen.getByRole('combobox', { name: /^Doctor/i })).toHaveValue('');
  });
});
