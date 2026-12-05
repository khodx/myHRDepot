import { mhdFormatDate, mhdToIsoDateString } from '@/utils/mhdDateFormat';

import type { MhdTask } from './Types';
import type { MhdListRow } from '@/components/ui/mhdListTypes';

export function mhdTaskIsComplete(task: MhdTask): boolean {
  return task.completedDate !== null || task.statusName === 'Completed';
}

export function mhdTaskStage(task: MhdTask): MhdListRow['stage'] {
  if (mhdTaskIsComplete(task)) return 'done';
  if (task.dueDate !== null && task.dueDate < mhdToIsoDateString()) return 'act';
  return 'open';
}

export function mhdTaskToListRow(task: MhdTask): MhdListRow {
  return {
    id: task.id,
    name: task.title,
    detail: `${task.priorityName ?? '—'} · ${task.companyName || '—'}`,
    statusLabel: task.statusName,
    stage: mhdTaskStage(task),
    date: mhdFormatDate(task.dueDate ?? task.assignedDate),
    owner: task.assignedDisplayNames.join(', ') || '—',
  };
}

export function mhdTasksToListRows(tasks: MhdTask[]): MhdListRow[] {
  return tasks.map(mhdTaskToListRow);
}
