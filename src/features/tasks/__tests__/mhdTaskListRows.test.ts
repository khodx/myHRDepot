import { describe, expect, it } from 'vitest';

import type { MhdTask } from '../Types';
import { mhdTaskToListRow } from '../mhdTaskListRows';

const task: MhdTask = {
  id: 'task-1',
  referenceId: 'TASK-1',
  companyId: 'company-1',
  companyName: 'Acme',
  title: 'Prepare report',
  descriptionPlainText: null,
  descriptionRichText: null,
  detailedInstructionsPlainText: null,
  detailedInstructionsRichText: null,
  linkLabel: null,
  linkUrl: null,
  statusId: 'status-1',
  statusName: 'Open',
  statusColorToken: null,
  priorityId: 'priority-1',
  priorityName: 'High',
  priorityColorToken: null,
  assignedDate: '2999-01-01',
  startDate: null,
  dueDate: '2999-01-02',
  completedDate: null,
  manualProgressPercent: 20,
  calculatedProgressPercent: null,
  assignedUserIds: ['user-1'],
  assignedDisplayNames: ['Ada Lovelace'],
  noteCount: 0,
  attachmentCount: 0,
  createdAt: '2999-01-01T00:00:00Z',
  createdBy: 'user-1',
  updatedAt: '2999-01-01T00:00:00Z',
  updatedBy: 'user-1',
};

describe('mhdTaskToListRow', () => {
  it('maps task fields to the shared list row', () => {
    expect(mhdTaskToListRow(task)).toMatchObject({
      id: 'task-1',
      name: 'Prepare report',
      detail: 'High · Acme',
      statusLabel: 'Open',
      stage: 'open',
      owner: 'Ada Lovelace',
    });
  });

  it('uses placeholders for missing fields and marks completion', () => {
    expect(
      mhdTaskToListRow({
        ...task,
        companyName: '',
        priorityName: null,
        assignedDisplayNames: [],
        completedDate: '2999-01-03',
      }),
    ).toMatchObject({ detail: '— · —', stage: 'done', owner: '—' });
  });
});
