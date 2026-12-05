import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdCompany } from './Types';
import type { MhdListColumn, MhdListRow } from '@/components/ui/mhdListTypes';

export const mhdCompanyColumns: MhdListColumn[] = [
  { key: 'name', label: 'Company Name', link: true },
  { key: 'address', label: 'Address' },
  { key: 'phone', label: 'Phone Number' },
  { key: 'email', label: 'Email' },
  { key: 'status', label: 'Status', kind: 'status' },
];

function companyDetail(company: MhdCompany): string {
  const details = [
    company.employeeCount === null ? null : `${company.employeeCount} employees`,
    company.headquartersLocation,
  ].filter((detail): detail is string => Boolean(detail));

  return details.length > 0 ? details.join(' · ') : '—';
}

export function mhdCompanyToListRow(company: MhdCompany): MhdListRow {
  return {
    id: company.id,
    name: company.companyName,
    detail: companyDetail(company),
    statusLabel: company.industry ?? '—',
    stage: 'done',
    date: mhdFormatDate(company.createdAt),
    owner: '—',
    // Address is the company's free-text headquarters location; phone and email are its primary COMPANY contact_methods.
    cells: {
      name: company.companyName,
      address: company.headquartersLocation || '—',
      phone: company.primaryPhone || '—',
      email: company.primaryEmail || '—',
    },
  };
}

export function mhdCompaniesToListRows(companies: MhdCompany[]): MhdListRow[] {
  return companies.map(mhdCompanyToListRow);
}
