import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MhdPlatformUser } from '../Types';

const navigate = vi.fn();
const useMhdPlatformUsers = vi.fn();

vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
vi.mock('../Hook', () => ({
  useMhdPlatformUsers: (filters: { companyId: string; searchTerm: string }) =>
    useMhdPlatformUsers(filters),
}));

import { MhdUsersPage } from '../components/MhdUsersPage';

const user: MhdPlatformUser = {
  id: 'user-1',
  email: 'alex@example.com',
  companyId: 'company-1',
  companyName: 'Acme Inc.',
  isAdmin: false,
  personId: null,
  personDisplayName: 'Alex Smith',
  deactivatedAt: null,
  deactivatedBy: null,
  createdAt: '2026-01-15T12:00:00.000Z',
  updatedAt: '2026-01-15T12:00:00.000Z',
};

describe('MhdUsersPage', () => {
  beforeEach(() => {
    navigate.mockReset();
    useMhdPlatformUsers.mockReturnValue({ data: [user], isLoading: false, error: null });
  });

  it('renders rows from the users query', () => {
    render(<MhdUsersPage />);
    expect(screen.getByText('Alex Smith')).toBeInTheDocument();
    expect(useMhdPlatformUsers).toHaveBeenCalledWith({ companyId: 'ALL', searchTerm: '' });
  });

  it('navigates when a row name is opened', () => {
    render(<MhdUsersPage />);
    fireEvent.click(screen.getByText('Alex Smith'));
    expect(navigate).toHaveBeenCalledWith('/users/user-1');
  });
});
