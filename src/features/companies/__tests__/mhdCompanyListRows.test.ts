import { describe, expect, it } from 'vitest';

import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdCompany } from '../Types';
import { mhdCompaniesToListRows, mhdCompanyToListRow } from '../mhdCompanyListRows';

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

describe('mhdCompanyToListRow', () => {
  it('maps a company to the shared list row shape', () => {
    expect(mhdCompanyToListRow(company)).toEqual({
      id: 'company-1',
      name: 'Acme Inc.',
      detail: '12 employees · Seattle',
      statusLabel: 'Technology',
      stage: 'done',
      date: mhdFormatDate(company.createdAt),
      owner: '—',
      cells: { name: 'Acme Inc.', address: 'Seattle', phone: '—', email: '—' },
    });
  });

  it('shows the company primary phone and email when present', () => {
    expect(
      mhdCompanyToListRow({ ...company, primaryPhone: '(619) 555-0117', primaryEmail: 'hr@acme.example.com' }).cells,
    ).toEqual({ name: 'Acme Inc.', address: 'Seattle', phone: '(619) 555-0117', email: 'hr@acme.example.com' });
  });

  it('omits missing detail parts and uses placeholders when needed', () => {
    expect(
      mhdCompanyToListRow({
        ...company,
        industry: null,
        employeeCount: null,
        headquartersLocation: 'Austin',
      }),
    ).toMatchObject({ detail: 'Austin', statusLabel: '—' });

    expect(
      mhdCompanyToListRow({
        ...company,
        employeeCount: null,
        headquartersLocation: null,
      }),
    ).toMatchObject({ detail: '—' });
  });
});

describe('mhdCompaniesToListRows', () => {
  it('maps every company in order', () => {
    expect(mhdCompaniesToListRows([company])).toHaveLength(1);
    expect(mhdCompaniesToListRows([company])[0]?.id).toBe(company.id);
  });
});
