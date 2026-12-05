import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MhdCompany } from '../Types';

const navigate = vi.fn();
const useMhdCompanies = vi.fn();

vi.mock('react-router-dom', () => ({
  useNavigate: () => navigate,
}));

vi.mock('../Hook', () => ({
  useMhdCompanies: (filters: { searchTerm: string }) => useMhdCompanies(filters),
}));

import { MhdCompaniesPage } from '../components/MhdCompaniesPage';

const company: MhdCompany = {
  id: 'company-1',
  referenceId: 'COMP-1',
  companyName: 'Acme Inc.',
  industry: 'Technology',
  employeeCount: 12,
  headquartersLocation: 'Seattle',
  createdAt: '2026-01-15T12:00:00.000Z',
  createdBy: null,
  updatedAt: '2026-01-15T12:00:00.000Z',
  updatedBy: null,
};

describe('MhdCompaniesPage', () => {
  beforeEach(() => {
    navigate.mockReset();
    useMhdCompanies.mockReturnValue({ data: [company], isLoading: false, error: null });
  });

  it('renders rows from the companies query', () => {
    render(<MhdCompaniesPage />);

    expect(screen.getByText('Acme Inc.')).toBeInTheDocument();
    expect(useMhdCompanies).toHaveBeenCalledWith({ searchTerm: '' });
  });

  it('navigates when a row name is opened', () => {
    render(<MhdCompaniesPage />);

    fireEvent.click(screen.getByText('Acme Inc.'));

    expect(navigate).toHaveBeenCalledWith('/companies/company-1');
  });
});
