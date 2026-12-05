import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdAuth } from '@/features/authentication/Hook';
import { useMhdTasks } from '../Hook';
import { mhdTaskColumns, mhdTasksToListRows } from '../mhdTaskListRows';

export function MhdTasksPage() {
  const navigate = useNavigate();
  const { authUserId } = useMhdAuth();
  const query = useMhdTasks(authUserId ? { actorUserId: authUserId } : null);

  return (
    <MhdListPage
      title="Tasks"
      columns={mhdTaskColumns}
      rows={mhdTasksToListRows(query.tasks)}
      isLoading={query.isLoading}
      errorMessage={query.errorMessage}
      onOpenRow={(id) => navigate(`/tasks/${id}`)}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
