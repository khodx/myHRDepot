import { useNavigate, useParams } from 'react-router-dom';

import { mhdCanMutateActivities } from '@/appshell/mhdRouteAccess';
import { MhdOverviewCards, MhdRecordPage } from '@/components/ui/MhdRecordPage';
import { useMhdAuth } from '@/features/authentication/Hook';
import { mhdFormatDate } from '@/utils/mhdDateFormat';
import { useMhdActivity, useMhdActivityActions } from '../Hook';
import { mhdActivityStage } from '../mhdActivityListRows';
import { mhdFormatActivityStatus, mhdFormatActivityType } from '../Types';

export function MhdActivityRecordPage() {
  const navigate = useNavigate();
  const { activityId } = useParams<{ activityId: string }>();
  const { roles } = useMhdAuth();
  const actions = useMhdActivityActions();
  const query = useMhdActivity(activityId ?? null);
  const activity = query.data;
  const canMutate = mhdCanMutateActivities(roles);
  const errorMessage = query.error
    ? query.error instanceof Error
      ? query.error.message
      : String(query.error)
    : null;

  const record = activity
    ? {
        id: activity.id,
        title: activity.title,
        subtitle: activity.companyName,
        statusLabel: mhdFormatActivityStatus(activity.status),
        stage: mhdActivityStage(activity.status),
        overview: [
          { label: 'Type', value: mhdFormatActivityType(activity.activityType) },
          { label: 'Person', value: activity.personDisplayName ?? '—' },
          { label: 'Company', value: activity.companyName || '—' },
          { label: 'Scheduled', value: mhdFormatDate(activity.scheduledAt) },
          { label: 'Occurred', value: mhdFormatDate(activity.occurredAt) },
          {
            label: 'Duration',
            value: activity.durationMinutes == null ? '—' : `${activity.durationMinutes} minutes`,
          },
          { label: 'Location', value: activity.location ?? '—' },
          { label: 'Outcome', value: activity.outcomeSummary ?? '—' },
          { label: 'Reference', value: activity.referenceId },
        ],
      }
    : null;

  return (
    <MhdRecordPage
      moduleLabel="Activity"
      listPath="/activities"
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
                <p>{activity?.descriptionPlainText ?? '—'}</p>
              </section>
            </>
          ),
        },
      ]}
      fields={[]}
      onSave={async () => undefined}
      onDelete={async () => {
        await actions.deleteActivity.mutateAsync({ activityId: activityId ?? '' });
        navigate('/activities');
      }}
      onEdit={() => undefined}
      onCancel={() => navigate(`/activities/${activityId}`)}
      canEdit={false}
      canDelete={canMutate}
    />
  );
}
