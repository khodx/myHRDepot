import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdCompanies } from '../Hook';
import { mhdCompanyColumns, mhdCompaniesToListRows } from '../mhdCompanyListRows';

export function MhdCompaniesPage() {
  const navigate = useNavigate();
  const companiesQuery = useMhdCompanies({ searchTerm: '' });
  const errorMessage = companiesQuery.error
    ? companiesQuery.error instanceof Error
      ? companiesQuery.error.message
      : String(companiesQuery.error)
    : null;

  return (
    <MhdListPage
      title="Company"
      columns={mhdCompanyColumns}
      rows={mhdCompaniesToListRows(companiesQuery.data ?? [])}
      isLoading={companiesQuery.isLoading}
      errorMessage={errorMessage}
      onOpenRow={(id) => navigate(`/companies/${id}`)}
      onEditRow={(id) => navigate(`/companies/${id}`)}
      onNew={() => navigate('/companies/new')}
      hasNewAction
    />
  );
}
