import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdAutomationRules, useMhdAutomationCompanyScope } from '../Hook';
import { MhdAutomationCompanyPicker } from './MhdAutomationCompanyPicker';
import { mhdAutomationRuleColumns, mhdAutomationRulesToListRows } from '../mhdAutomationListRows';

export function MhdAutomationsPage() {
  const navigate = useNavigate();
  const { companyId, setCompanyId, canChoose } = useMhdAutomationCompanyScope();
  const query = useMhdAutomationRules(companyId);

  return (
    <MhdListPage
      title="Automations"
      columns={mhdAutomationRuleColumns}
      rows={mhdAutomationRulesToListRows(query.data ?? [])}
      isLoading={query.isLoading}
      errorMessage={query.error ? query.error.message : null}
      onOpenRow={(id) => navigate(`/automations/rules/${id}`)}
      toolbar={canChoose ? <MhdAutomationCompanyPicker companyId={companyId} onChange={setCompanyId} /> : undefined}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
