import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  useMhdDeactivatePlatformUser,
  useMhdDeletePlatformUser,
  useMhdPlatformUser,
  useMhdReactivatePlatformUser,
} from '../Hook';
import { MhdUserRecordPage } from '../components/MhdUserRecordPage';

vi.mock('../Hook', () => ({
  useMhdDeactivatePlatformUser: vi.fn(),
  useMhdDeletePlatformUser: vi.fn(),
  useMhdPlatformUser: vi.fn(),
  useMhdReactivatePlatformUser: vi.fn(),
}));

const user = {
  id: 'user-1',
  email: 'alex@example.com',
  companyId: 'company-1',
  companyName: 'Acme Inc.',
  isAdmin: true,
  personId: 'person-1',
  personDisplayName: 'Alex Smith',
  deactivatedAt: null,
  deactivatedBy: null,
  createdAt: '2026-01-15T12:00:00.000Z',
  updatedAt: '2026-01-15T12:00:00.000Z',
};

const mockedUseMhdPlatformUser = vi.mocked(useMhdPlatformUser);
const mockedUseMhdDeactivate = vi.mocked(useMhdDeactivatePlatformUser);
const mockedUseMhdReactivate = vi.mocked(useMhdReactivatePlatformUser);
const mockedUseMhdDelete = vi.mocked(useMhdDeletePlatformUser);

function renderPage(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <MhdUserRecordPage />
    </MemoryRouter>,
  );
}

describe('MhdUserRecordPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseMhdPlatformUser.mockReturnValue({
      data: user,
      isLoading: false,
      error: null,
    } as never);
    mockedUseMhdDeactivate.mockReturnValue({ mutateAsync: vi.fn() } as never);
    mockedUseMhdReactivate.mockReturnValue({ mutateAsync: vi.fn() } as never);
    mockedUseMhdDelete.mockReturnValue({ mutateAsync: vi.fn() } as never);
  });

  it('renders overview and active actions', () => {
    renderPage('/users/user-1');
    expect(screen.getByRole('heading', { name: 'Alex Smith' })).toBeInTheDocument();
    expect(screen.getByText('Acme Inc.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Deactivate' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
  });

  it('shows Reactivate and delete confirmation for a deactivated user', () => {
    mockedUseMhdPlatformUser.mockReturnValue({
      data: { ...user, deactivatedAt: '2026-02-01T00:00:00.000Z' },
      isLoading: false,
      error: null,
    } as never);
    renderPage('/users/user-1');
    expect(screen.getByRole('button', { name: 'Reactivate' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getByRole('alertdialog', { name: 'Delete record' })).toBeInTheDocument();
  });
});
