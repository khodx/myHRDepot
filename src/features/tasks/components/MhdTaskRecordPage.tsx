import { useNavigate, useParams } from 'react-router-dom';

import { MhdOverviewCards, MhdRecordPage } from '@/components/ui/MhdRecordPage';
import { useMhdAuth } from '@/features/authentication/Hook';
import { mhdFormatDate } from '@/utils/mhdDateFormat';
import { useMhdDeleteTask, useMhdTask } from '../Hook';
import { mhdTaskStage } from '../mhdTaskListRows';

export function MhdTaskRecordPage() {
  const navigate = useNavigate();
  const { taskId } = useParams<{ taskId: string }>();
  const { authUserId } = useMhdAuth();
  const query = useMhdTask(taskId ?? '');
  const deleteTask = useMhdDeleteTask();
  const task = query.data;
  const errorMessage = query.error
    ? query.error instanceof Error
      ? query.error.message
      : String(query.error)
    : null;

  const record = task
    ? {
        id: task.id,
        title: task.title,
        subtitle: task.companyName || '—',
        statusLabel: task.statusName,
        stage: mhdTaskStage(task),
        overview: [
          { label: 'Priority', value: task.priorityName ?? '—' },
          { label: 'Company', value: task.companyName || '—' },
          { label: 'Assigned', value: task.assignedDisplayNames.join(', ') || '—' },
          { label: 'Start', value: mhdFormatDate(task.startDate) },
          { label: 'Due', value: mhdFormatDate(task.dueDate) },
          { label: 'Completed', value: mhdFormatDate(task.completedDate) },
          { label: 'Progress', value: `${task.manualProgressPercent}%` },
          { label: 'Reference', value: task.referenceId },
        ],
      }
    : null;

  return (
    <MhdRecordPage
      moduleLabel="Task"
      listPath="/tasks"
      record={record}
      isLoading={query.isLoading}
      errorMessage={errorMessage}
      mode="view"
      tabs={[
        {
          key: 'overview',
          label: 'Overview',
          content: (
            <>
              <MhdOverviewCards overview={record?.overview ?? []} />
              <section className="cd2">
                <h6>Description</h6>
                <p>{task?.descriptionPlainText ?? '—'}</p>
              </section>
            </>
          ),
        },
      ]}
      fields={[]}
      onSave={async () => undefined}
      onDelete={async () => {
        if (!taskId || !authUserId) return;
        await deleteTask.mutateAsync({ taskId, actorUserId: authUserId });
        navigate('/tasks');
      }}
      onEdit={() => undefined}
      onCancel={() => navigate(`/tasks/${taskId}`)}
      canEdit={false}
      canDelete={Boolean(task) && Boolean(authUserId)}
    />
  );
}
