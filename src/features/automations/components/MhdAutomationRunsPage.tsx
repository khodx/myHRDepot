import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdAutomationRuns, useMhdAutomationCompanyScope } from '../Hook';
import { MhdAutomationCompanyPicker } from './MhdAutomationCompanyPicker';
import { mhdAutomationRunColumns, mhdAutomationRunsToListRows } from '../mhdAutomationListRows';

export function MhdAutomationRunsPage() {
  const navigate = useNavigate();
  const { companyId, setCompanyId, canChoose } = useMhdAutomationCompanyScope();
  const query = useMhdAutomationRuns(companyId);

  return (
    <MhdListPage
      title="Run History"
      columns={mhdAutomationRunColumns}
      rows={mhdAutomationRunsToListRows(query.data ?? [])}
      isLoading={query.isLoading}
      errorMessage={query.error ? query.error.message : null}
      onOpenRow={(id) => navigate(`/automations/runs/${id}`)}
      toolbar={canChoose ? <MhdAutomationCompanyPicker companyId={companyId} onChange={setCompanyId} /> : undefined}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
