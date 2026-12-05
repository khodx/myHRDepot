import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdCompany } from './Types';
import type { MhdListRow } from '@/components/ui/mhdListTypes';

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
  };
}

export function mhdCompaniesToListRows(companies: MhdCompany[]): MhdListRow[] {
  return companies.map(mhdCompanyToListRow);
}
