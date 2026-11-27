import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { store } from '../app/store';
import AuthPage from '../pages/AuthPage';

describe('patient authentication screens', () => {
  it('shows email/password fields for login', () => {
    render(<Provider store={store}><MemoryRouter><AuthPage mode="login" /></MemoryRouter></Provider>);
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('you@example.com')).toBeRequired();
    expect(screen.getByPlaceholderText('Enter password')).toBeRequired();
  });
  it('asks for name, contact number and password during registration', () => {
    render(<Provider store={store}><MemoryRouter><AuthPage mode="signup" /></MemoryRouter></Provider>);
    expect(screen.getByPlaceholderText('Enter your full name')).toBeRequired();
    expect(screen.getByPlaceholderText('+91 9876543210')).toBeRequired();
    expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
  });
});
