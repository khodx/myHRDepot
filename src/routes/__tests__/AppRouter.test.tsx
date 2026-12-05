import { render, screen } from '@testing-library/react';
import { Navigate, Outlet } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AppRouter } from '../AppRouter';

const auth = vi.hoisted(() => ({ isAuthenticated: false }));

vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({
    isAuthenticated: auth.isAuthenticated,
    isLoading: false,
    roles: ['Employee'],
    profile: { firstName: 'Isabel', displayName: 'Isabel Fontaine' },
  }),
}));

vi.mock('@/features/authentication/MhdProtectedRoute', () => ({
  MhdProtectedRoute: () => (auth.isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />),
}));

vi.mock('@/appshell/MhdAppShell', () => ({ MhdAppShell: () => <Outlet /> }));
vi.mock('@/appshell/MhdAppsHomePage', () => ({
  MhdAppsHomePage: () => <h1>All Apps launcher</h1>,
}));

describe('AppRouter', () => {
  beforeEach(() => {
    auth.isAuthenticated = false;
    window.history.pushState({}, '', '/');
  });

  it('redirects unauthenticated users to login', () => {
    render(<AppRouter />);
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('renders the launcher for authenticated users', () => {
    auth.isAuthenticated = true;
    render(<AppRouter />);
    expect(screen.getByRole('heading', { name: 'All Apps launcher' })).toBeInTheDocument();
  });
});
