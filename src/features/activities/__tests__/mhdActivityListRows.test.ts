import { describe, expect, it } from 'vitest';

import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdActivity } from '../Types';
import { mhdActivitiesToListRows, mhdActivityToListRow } from '../mhdActivityListRows';

const activity: MhdActivity = {
  id: 'activity-1',
  referenceId: 'ACTV-1',
  companyId: 'company-1',
  companyName: 'Acme',
  personId: 'person-1',
  personDisplayName: 'Ada Lovelace',
  parentTaskId: null,
  activityType: 'ONE_ON_ONE',
  title: 'Check-in',
  descriptionPlainText: 'Confidential note',
  descriptionRichText: null,
  status: 'PLANNED',
  scheduledAt: '2026-01-15T12:00:00.000Z',
  occurredAt: null,
  durationMinutes: null,
  location: null,
  outcomeSummary: null,
  followUpTaskId: null,
  linkLabel: null,
  linkUrl: null,
  isConfidential: true,
  createdAt: '2026-01-01T12:00:00.000Z',
  createdBy: 'user-1',
  updatedAt: '2026-01-01T12:00:00.000Z',
  updatedBy: 'user-1',
  participantDisplayNames: ['Jordan'],
  subActivityTotalCount: 0,
  subActivityDoneCount: 0,
  noteCount: 0,
  attachmentCount: 0,
};

describe('mhdActivityToListRow', () => {
  it('maps activity fields without exposing descriptions', () => {
    expect(mhdActivityToListRow(activity)).toEqual({
      id: 'activity-1',
      name: 'Check-in',
      detail: 'One-on-One · Ada Lovelace',
      statusLabel: 'Planned',
      stage: 'open',
      date: mhdFormatDate(activity.scheduledAt),
      owner: 'Jordan',
    });
    expect(JSON.stringify(mhdActivityToListRow(activity))).not.toContain('Confidential note');
  });

  it('uses fallbacks for missing fields and maps status stages', () => {
    expect(
      mhdActivityToListRow({
        ...activity,
        personDisplayName: null,
        companyName: '',
        participantDisplayNames: [],
        scheduledAt: null,
        occurredAt: null,
        status: 'COMPLETED',
      }),
    ).toMatchObject({ detail: 'One-on-One · —', stage: 'done', owner: '—' });
  });
});

describe('mhdActivitiesToListRows', () => {
  it('maps every activity in order', () => {
    expect(mhdActivitiesToListRows([activity])[0]?.id).toBe(activity.id);
  });
});
