import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ToastProvider } from '../contexts/ToastContext';
import { AuthProvider } from '../contexts/AuthContext';
import { ProtectedRoute, RoleGuard } from '../components/auth/RouteGuards';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import * as api from '../services/api';

function renderWithAuth(initialEntry: string, routes: JSX.Element) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <MemoryRouter initialEntries={[initialEntry]}>{routes}</MemoryRouter>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>,
  );
}

describe('Phase 4 Authentication UI & Route Guards', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('validates login inputs and displays backend invalid credential errors', async () => {
    vi.spyOn(api, 'loginAccount').mockRejectedValueOnce({
      response: { data: { error: { message: 'Invalid email or password' } } },
    });

    renderWithAuth(
      '/auth/login',
      <Routes>
        <Route path="/auth/login" element={<LoginPage />} />
      </Routes>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Email and password are required.');

    fireEvent.change(screen.getByLabelText('Email Address'), {
      target: { value: 'merchant@paynode.io' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'WrongPass123' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password');
  });

  it('enforces password strength and matching confirmation on RegisterPage', () => {
    renderWithAuth(
      '/auth/register',
      <Routes>
        <Route path="/auth/register" element={<RegisterPage />} />
      </Routes>,
    );

    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText('Work Email'), { target: { value: 'jane@acme.io' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'weak' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'weak' } });

    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Password does not meet security requirements.',
    );

    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'StrongPass1' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'Different1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Passwords do not match.');
  });

  it('activates account directly on RegisterPage without email verification prompt', async () => {
    const spy = vi.spyOn(api, 'registerAccount').mockResolvedValueOnce({
      userId: 'u-99',
      email: 'jane@acme.io',
      status: 'ACTIVE',
      message: 'Registration successful. You may now sign in.',
    });

    renderWithAuth(
      '/auth/register',
      <Routes>
        <Route path="/auth/register" element={<RegisterPage />} />
      </Routes>,
    );

    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText('Work Email'), { target: { value: 'jane@acme.io' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'StrongPass1' } });
    fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'StrongPass1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    expect(await screen.findByText('Account Ready')).toBeInTheDocument();
    expect(screen.queryByText(/Verify Your Email/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Sign In to Your Account/i })).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('redirects unauthenticated users from ProtectedRoute to /auth/login', async () => {
    renderWithAuth(
      '/dashboard',
      <Routes>
        <Route path="/auth/login" element={<div>Login Screen</div>} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <div>Private Merchant Dashboard</div>
            </ProtectedRoute>
          }
        />
      </Routes>,
    );

    expect(await screen.findByText('Login Screen')).toBeInTheDocument();
  });

  it('blocks CUSTOMER role from admin RoleGuard with 403 Access Restricted', async () => {
    api.writeStoredTokens({ accessToken: 'tok-1', refreshToken: 'ref-1' });
    vi.spyOn(api, 'fetchCurrentUser').mockResolvedValueOnce({
      id: 'u-1',
      email: 'merchant@paynode.io',
      status: 'ACTIVE',
      kycStatus: 'VERIFIED',
      emailVerifiedAt: '2026-12-14T00:00:00Z',
      twoFactorEnabled: false,
      roles: ['CUSTOMER'],
      permissions: ['payments:read'],
      profile: {
        fullName: 'Alex Mercer',
        companyName: 'Nordic Cloud',
        websiteUrl: null,
        countryCode: null,
        defaultFiatCurrency: 'USD',
        settlementMode: 'SANDBOX',
        avatarInitials: 'AM',
        timezone: 'UTC',
      },
    });

    renderWithAuth(
      '/admin',
      <Routes>
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['SUPER_ADMIN', 'ADMIN']}>
                <div>Admin Secret Console</div>
              </RoleGuard>
            </ProtectedRoute>
          }
        />
      </Routes>,
    );

    expect(await screen.findByText('403 — Access Restricted')).toBeInTheDocument();
    expect(screen.queryByText('Admin Secret Console')).not.toBeInTheDocument();
  });
});
