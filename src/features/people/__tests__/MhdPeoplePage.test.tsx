import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const navigate = vi.fn();
const useMhdPeople = vi.fn();
const useMhdCurrentEmploymentStates = vi.fn();

vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
vi.mock('../Hook', () => ({
  useMhdPeople: (filters: unknown) => useMhdPeople(filters),
  useMhdCurrentEmploymentStates: () => useMhdCurrentEmploymentStates(),
}));

import { MhdPeoplePage } from '../components/MhdPeoplePage';

const person = {
  id: 'person-1',
  displayName: 'Ada Lovelace',
  companyName: 'Acme',
  primaryEmail: 'ada@example.com',
  managerDisplayName: null,
  createdAt: '2026-01-15T12:00:00.000Z',
};

describe('MhdPeoplePage', () => {
  beforeEach(() => {
    navigate.mockReset();
    useMhdPeople.mockReturnValue({ people: [person], isLoading: false, errorMessage: null });
    useMhdCurrentEmploymentStates.mockReturnValue({
      data: { 'person-1': 'ON_LEAVE' },
      isLoading: false,
      error: null,
    });
  });

  it('renders mocked people and opens a row', () => {
    render(<MhdPeoplePage />);
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.getAllByText('On Leave').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByText('Ada Lovelace'));
    expect(navigate).toHaveBeenCalledWith('/people/person-1');
    expect(useMhdPeople).toHaveBeenCalledWith({ companyId: 'ALL', searchTerm: '' });
  });
});
