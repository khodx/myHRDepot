import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdListRow } from '@/components/ui/mhdListTypes';
import { mhdFormatActivityStatus, mhdFormatActivityType, type MhdActivity } from './Types';

export function mhdActivityStage(status: MhdActivity['status']): MhdListRow['stage'] {
  if (status === 'COMPLETED') return 'done';
  if (status === 'CANCELLED' || status === 'NO_SHOW') return 'act';
  return 'open';
}

export function mhdActivityToListRow(activity: MhdActivity): MhdListRow {
  return {
    id: activity.id,
    name: activity.title,
    detail: `${mhdFormatActivityType(activity.activityType)} · ${
      activity.personDisplayName || activity.companyName || '—'
    }`,
    statusLabel: mhdFormatActivityStatus(activity.status),
    stage: mhdActivityStage(activity.status),
    date: mhdFormatDate(activity.scheduledAt ?? activity.occurredAt ?? activity.createdAt),
    owner: activity.participantDisplayNames[0] ?? '—',
  };
}

export function mhdActivitiesToListRows(activities: MhdActivity[]): MhdListRow[] {
  return activities.map(mhdActivityToListRow);
}
