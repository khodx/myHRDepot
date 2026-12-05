import { mhdFormatDate, mhdToIsoDateString } from '@/utils/mhdDateFormat';

import type { MhdTask } from './Types';
import type { MhdListColumn, MhdListRow } from '@/components/ui/mhdListTypes';

export const mhdTaskColumns: MhdListColumn[] = [
  { key: 'company', label: 'Company', width: '15%' },
  { key: 'subject', label: 'Subject', link: true, width: '24%' },
  { key: 'assignedTo', label: 'Assigned To' },
  { key: 'assignedDate', label: 'Assigned Date' },
  { key: 'startDate', label: 'Start Date' },
  { key: 'dueDate', label: 'Due Date' },
  { key: 'status', label: 'Status', kind: 'status' },
];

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
    cells: {
      company: task.companyName || '—',
      subject: task.title,
      assignedTo: task.assignedDisplayNames.join(', ') || '—',
      assignedDate: mhdFormatDate(task.assignedDate),
      startDate: mhdFormatDate(task.startDate),
      dueDate: mhdFormatDate(task.dueDate),
    },
    sortCells: {
      assignedDate: task.assignedDate ?? '',
      startDate: task.startDate ?? '',
      dueDate: task.dueDate ?? '',
    },
  };
}

export function mhdTasksToListRows(tasks: MhdTask[]): MhdListRow[] {
  return tasks.map(mhdTaskToListRow);
}
