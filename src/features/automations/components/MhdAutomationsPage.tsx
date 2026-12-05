import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdAuth } from '@/features/authentication/Hook';
import { useMhdAutomationRules } from '../Hook';
import { mhdAutomationRuleColumns, mhdAutomationRulesToListRows } from '../mhdAutomationListRows';

export function MhdAutomationsPage() {
  const navigate = useNavigate();
  const { profile } = useMhdAuth();
  const query = useMhdAutomationRules(profile?.companyId ?? null);

  return (
    <MhdListPage
      title="Automations"
      columns={mhdAutomationRuleColumns}
      rows={mhdAutomationRulesToListRows(query.data ?? [])}
      isLoading={query.isLoading}
      errorMessage={query.error ? query.error.message : null}
      onOpenRow={(id) => navigate(`/automations/rules/${id}`)}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
