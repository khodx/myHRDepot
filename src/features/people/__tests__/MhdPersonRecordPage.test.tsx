import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdPersonRecordPage } from '../components/MhdPersonRecordPage';
import { useMhdPerson, useMhdPersonCurrentEmploymentState } from '../Hook';

vi.mock('../Hook', () => ({
  useMhdPerson: vi.fn(),
  useMhdPersonCurrentEmploymentState: vi.fn(),
}));

const person = {
  id: 'person-1',
  referenceId: 'PERS-001',
  displayName: 'Ada Lovelace',
  companyName: 'Acme',
  managerDisplayName: 'Grace Hopper',
  primaryEmail: 'ada@example.com',
  primaryPhone: '555-0100',
  primaryMobile: null,
  createdAt: '2026-01-02T00:00:00.000Z',
};

describe('MhdPersonRecordPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useMhdPerson).mockReturnValue({
      data: person,
      isLoading: false,
      error: null,
    } as never);
    vi.mocked(useMhdPersonCurrentEmploymentState).mockReturnValue({
      data: { state: 'ACTIVE' },
      isLoading: false,
      error: null,
    } as never);
  });

  it('renders the person view and employment overview', () => {
    render(
      <MemoryRouter initialEntries={['/people/person-1']}>
        <MhdPersonRecordPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Ada Lovelace' })).toBeInTheDocument();
    expect(screen.getAllByText('Active').length).toBeGreaterThan(0);
    expect(screen.getByText('PERS-001')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  });
});
