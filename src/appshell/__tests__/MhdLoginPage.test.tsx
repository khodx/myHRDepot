import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdLoginPage } from '../MhdLoginPage';

const auth = vi.hoisted(() => ({
  attempts: [] as unknown[],
  failWith: null as Error | null,
  signIn: async (input: unknown) => {
    auth.attempts.push(input);
    if (auth.failWith) throw auth.failWith;
  },
}));

vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({ isAuthenticated: false, isLoading: false, signIn: auth.signIn }),
}));

describe('MhdLoginPage', () => {
  beforeEach(() => {
    auth.attempts.length = 0;
    auth.failWith = null;
  });

  it('shows validation errors', async () => {
    render(<MhdLoginPage />, { wrapper: MemoryRouter });
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Enter your password.')).toBeInTheDocument();
    expect(auth.attempts).toHaveLength(0);
  });

  it('calls sign-in with the submitted credentials and shows server errors', async () => {
    auth.failWith = new Error('Invalid credentials.');
    render(<MhdLoginPage />, { wrapper: MemoryRouter });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid credentials.');
    expect(auth.attempts).toEqual([{ email: 'user@example.com', password: 'secret' }]);
  });
});
