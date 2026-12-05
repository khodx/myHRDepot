import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdEnrollMfaPage } from '../MhdEnrollMfaPage';
import { MhdMfaChallengePage } from '../MhdMfaChallengePage';

const auth = vi.hoisted(() => ({
  verified: [] as string[],
  rejectCode: null as string | null,
  factors: [] as Array<{ id: string; status: 'verified' | 'unverified'; friendlyName: null }>,
  signOutCalls: 0,
}));

const authApi = vi.hoisted(() => {
  const api = {
    enrollTotpFactor: async () => ({
      factorId: 'factor-under-test',
      qrCodeSvg: 'data:image/svg+xml;utf-8,<svg/>',
      secret: 'JBSWY3DPEHPK3PXP',
    }),
    verifyTotpFactor: async (factorId: string, code: string) => {
      if (auth.rejectCode === code) throw new Error('Invalid TOTP code entered');
      auth.verified.push(`${factorId}:${code}`);
    },
    generateMfaRecoveryCodes: async () => ['alpha-1111', 'bravo-2222'],
    listMfaFactors: async () => auth.factors,
    signOut: async () => {
      auth.signOutCalls += 1;
    },
  };
  return api;
});

// The real auth context memoizes its value, so these functions are stable across renders.
vi.mock('../../Hook', () => ({ useMhdAuth: () => authApi }));

function Where() {
  return <span data-testid="where">{useLocation().pathname}</span>;
}

beforeEach(() => {
  auth.verified.length = 0;
  auth.rejectCode = null;
  auth.factors = [];
  auth.signOutCalls = 0;
});

describe('MhdEnrollMfaPage', () => {
  it('shows the QR code and key, verifies the code, then shows recovery codes once', async () => {
    render(<MhdEnrollMfaPage />, { wrapper: MemoryRouter });

    expect(await screen.findByAltText('Authenticator setup QR code')).toBeInTheDocument();
    expect(screen.getByText('JBSWY3DPEHPK3PXP')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Authentication Code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Verify And Continue' }));

    expect(await screen.findByText('alpha-1111')).toBeInTheDocument();
    expect(screen.getByText('bravo-2222')).toBeInTheDocument();
    expect(auth.verified).toEqual(['factor-under-test:123456']);
  });

  it('rejects a malformed code without calling the server', async () => {
    render(<MhdEnrollMfaPage />, { wrapper: MemoryRouter });
    await screen.findByAltText('Authenticator setup QR code');

    fireEvent.change(screen.getByLabelText('Authentication Code'), { target: { value: '12ab' } });
    fireEvent.click(screen.getByRole('button', { name: 'Verify And Continue' }));

    expect(await screen.findByText(/6-digit code/)).toBeInTheDocument();
    expect(auth.verified).toHaveLength(0);
  });

  it('shows the server error for a wrong code and stays on the scan step', async () => {
    auth.rejectCode = '000000';
    render(<MhdEnrollMfaPage />, { wrapper: MemoryRouter });
    await screen.findByAltText('Authenticator setup QR code');

    fireEvent.change(screen.getByLabelText('Authentication Code'), { target: { value: '000000' } });
    fireEvent.click(screen.getByRole('button', { name: 'Verify And Continue' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid TOTP code entered');
    expect(screen.queryByText('alpha-1111')).not.toBeInTheDocument();
  });
});

describe('MhdMfaChallengePage', () => {
  it('verifies against the verified factor and returns to the page the user wanted', async () => {
    auth.factors = [{ id: 'verified-factor', status: 'verified', friendlyName: null }];
    render(
      <MemoryRouter
        initialEntries={[{ pathname: '/mfa-challenge', state: { from: { pathname: '/people' } } }]}
      >
        <Routes>
          <Route path="/mfa-challenge" element={<MhdMfaChallengePage />} />
          <Route path="*" element={<Where />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(await screen.findByLabelText('Authentication Code'), {
      target: { value: '654321' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Verify' }));

    expect(await screen.findByTestId('where')).toHaveTextContent('/people');
    expect(auth.verified).toEqual(['verified-factor:654321']);
  });

  it('sends a user with no verified factor to enrollment', async () => {
    auth.factors = [{ id: 'half-done', status: 'unverified', friendlyName: null }];
    render(
      <MemoryRouter initialEntries={['/mfa-challenge']}>
        <Routes>
          <Route path="/mfa-challenge" element={<MhdMfaChallengePage />} />
          <Route path="*" element={<Where />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByTestId('where')).toHaveTextContent('/enroll-mfa');
  });

  it('signs out from the challenge page', async () => {
    auth.factors = [{ id: 'verified-factor', status: 'verified', friendlyName: null }];
    render(<MhdMfaChallengePage />, { wrapper: MemoryRouter });
    await screen.findByLabelText('Authentication Code');

    fireEvent.click(screen.getByRole('button', { name: 'Sign Out' }));
    expect(auth.signOutCalls).toBe(1);
  });
});
