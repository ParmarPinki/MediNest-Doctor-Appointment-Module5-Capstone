import { configureStore } from '@reduxjs/toolkit';
import auth from '../features/auth/authSlice';
import appointments from '../features/appointments/appointmentSlice';
import catalog from '../features/catalog/catalogSlice';

export const store = configureStore({ reducer: { auth, appointments, catalog } });
