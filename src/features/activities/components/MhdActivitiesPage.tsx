import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdActivities } from '../Hook';
import { mhdActivitiesToListRows } from '../mhdActivityListRows';

export function MhdActivitiesPage() {
  const navigate = useNavigate();
  const query = useMhdActivities({
    companyId: 'ALL',
    personId: 'ALL',
    taskId: 'ALL',
    activityType: 'ALL',
    status: 'ALL',
    searchTerm: '',
    from: '',
    to: '',
  });
  const errorMessage = query.error
    ? query.error instanceof Error
      ? query.error.message
      : String(query.error)
    : null;

  return (
    <MhdListPage
      title="Activities"
      rows={mhdActivitiesToListRows(query.data ?? [])}
      isLoading={query.isLoading}
      errorMessage={errorMessage}
      onOpenRow={(id) => navigate(`/activities/${id}`)}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
