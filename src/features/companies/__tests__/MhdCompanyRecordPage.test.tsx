import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdCompanyRecordPage } from '../components/MhdCompanyRecordPage';
import { useMhdCompany, useMhdCreateCompany, useMhdUpdateCompany } from '../Hook';

vi.mock('../Hook', () => ({
  useMhdCompany: vi.fn(),
  useMhdCreateCompany: vi.fn(),
  useMhdUpdateCompany: vi.fn(),
}));

const company = {
  id: 'company-1',
  referenceId: 'COMP-001',
  companyName: 'Acme',
  industry: 'Technology',
  employeeCount: 12,
  headquartersLocation: 'Seattle',
  createdAt: '2026-01-02T00:00:00.000Z',
  createdBy: null,
  updatedAt: '2026-01-02T00:00:00.000Z',
  updatedBy: null,
};

const mockedUseMhdCompany = vi.mocked(useMhdCompany);
const mockedUseMhdCreateCompany = vi.mocked(useMhdCreateCompany);
const mockedUseMhdUpdateCompany = vi.mocked(useMhdUpdateCompany);

function renderPage(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <MhdCompanyRecordPage />
    </MemoryRouter>,
  );
}

describe('MhdCompanyRecordPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseMhdCompany.mockReturnValue({ data: company, isLoading: false, error: null } as never);
    mockedUseMhdCreateCompany.mockReturnValue({ mutateAsync: vi.fn() } as never);
    mockedUseMhdUpdateCompany.mockReturnValue({ mutateAsync: vi.fn() } as never);
  });

  it('renders the company view', () => {
    renderPage('/companies/company-1');

    expect(screen.getByRole('heading', { name: 'Acme' })).toBeInTheDocument();
    expect(screen.getAllByText('Technology').length).toBeGreaterThan(0);
    expect(screen.getByText('COMP-001')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  });

  it('saves edited values with a parsed employee count', async () => {
    const mutateAsync = vi.fn().mockResolvedValue({ id: 'company-1' });
    mockedUseMhdUpdateCompany.mockReturnValue({ mutateAsync } as never);
    renderPage('/companies/company-1/edit');

    fireEvent.change(screen.getByLabelText('Company Name'), { target: { value: 'New Acme' } });
    fireEvent.change(screen.getByLabelText('Employee Count'), { target: { value: '24' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    await vi.waitFor(() =>
      expect(mutateAsync).toHaveBeenCalledWith({
        companyName: 'New Acme',
        industry: 'Technology',
        employeeCount: 24,
        headquartersLocation: 'Seattle',
      }),
    );
  });

  it('saves a new company', async () => {
    const mutateAsync = vi.fn().mockResolvedValue({ id: 'company-2' });
    mockedUseMhdCreateCompany.mockReturnValue({ mutateAsync } as never);
    mockedUseMhdCompany.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: null,
    } as never);
    renderPage('/companies/new');

    fireEvent.change(screen.getByLabelText('Company Name'), { target: { value: 'Beta' } });
    fireEvent.change(screen.getByLabelText('Employee Count'), { target: { value: '7' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    await vi.waitFor(() =>
      expect(mutateAsync).toHaveBeenCalledWith({
        companyName: 'Beta',
        industry: null,
        employeeCount: 7,
        headquartersLocation: null,
      }),
    );
  });

  it('shows validation errors', async () => {
    mockedUseMhdCompany.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: null,
    } as never);
    renderPage('/companies/new');

    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    expect(
      await screen.findByText('Company name must be at least 2 characters.'),
    ).toBeInTheDocument();
  });
});
