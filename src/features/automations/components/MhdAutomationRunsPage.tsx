import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdAuth } from '@/features/authentication/Hook';
import { useMhdAutomationRuns } from '../Hook';
import { mhdAutomationRunColumns, mhdAutomationRunsToListRows } from '../mhdAutomationListRows';

export function MhdAutomationRunsPage() {
  const navigate = useNavigate();
  const { profile } = useMhdAuth();
  const query = useMhdAutomationRuns(profile?.companyId ?? null);

  return (
    <MhdListPage
      title="Run History"
      columns={mhdAutomationRunColumns}
      rows={mhdAutomationRunsToListRows(query.data ?? [])}
      isLoading={query.isLoading}
      errorMessage={query.error ? query.error.message : null}
      onOpenRow={(id) => navigate(`/automations/runs/${id}`)}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
