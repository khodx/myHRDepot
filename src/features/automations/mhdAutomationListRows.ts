import type { MhdListColumn, MhdListRow, MhdListStage } from '@/components/ui/mhdListTypes';
import { mhdFormatDateTime } from '@/utils/mhdDateFormat';

import type {
  MhdAutomationRuleSummary,
  MhdAutomationRunStatus,
  MhdAutomationRunSummary,
} from './Types';

export const mhdAutomationRuleColumns: MhdListColumn[] = [
  { key: 'rule', label: 'Rule', link: true, width: '28%' },
  { key: 'event', label: 'Event' },
  { key: 'actions', label: 'Actions' },
  { key: 'conditions', label: 'Conditions' },
  { key: 'lastRun', label: 'Last Run' },
  { key: 'status', label: 'Status', kind: 'status' },
];

export const mhdAutomationRunColumns: MhdListColumn[] = [
  { key: 'run', label: 'Run', link: true },
  { key: 'rule', label: 'Rule', width: '26%' },
  { key: 'event', label: 'Event' },
  { key: 'started', label: 'Started' },
  { key: 'steps', label: 'Steps Succeeded' },
  { key: 'status', label: 'Status', kind: 'status' },
];

/** An armed rule is acting on live data; an unarmed one is waiting for a Platform Admin to arm it. */
export function mhdAutomationRuleStage(rule: Pick<MhdAutomationRuleSummary, 'isActive'>): MhdListStage {
  return rule.isActive ? 'done' : 'open';
}

/** FAILED and BLOCKED need an operator; a run that is still going is open; the rest are finished. */
export function mhdAutomationRunStage(status: MhdAutomationRunStatus): MhdListStage {
  if (status === 'FAILED' || status === 'BLOCKED') return 'act';
  if (status === 'PENDING' || status === 'RUNNING') return 'open';
  return 'done';
}

/** Run statuses arrive in capitals; the UI shows them as words. */
export function mhdAutomationStatusLabel(status: string): string {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

export function mhdAutomationRulesToListRows(rules: MhdAutomationRuleSummary[]): MhdListRow[] {
  return rules.map((rule) => {
    const statusLabel = rule.isActive ? 'Active' : 'Inactive';
    return {
      id: rule.id,
      name: rule.name,
      detail: rule.eventLabel,
      statusLabel,
      stage: mhdAutomationRuleStage(rule),
      date: mhdFormatDateTime(rule.lastRunAt),
      owner: rule.referenceId,
      cells: {
        rule: rule.name,
        event: rule.eventLabel,
        actions: String(rule.actionCount),
        conditions: String(rule.conditionCount),
        lastRun: rule.lastRunAt ? mhdFormatDateTime(rule.lastRunAt) : 'Never',
        status: statusLabel,
      },
      sortCells: { lastRun: rule.lastRunAt ?? '' },
    };
  });
}

export function mhdAutomationRunsToListRows(runs: MhdAutomationRunSummary[]): MhdListRow[] {
  return runs.map((run) => {
    const statusLabel = mhdAutomationStatusLabel(run.status);
    return {
      id: run.id,
      name: run.referenceId,
      detail: run.ruleName,
      statusLabel,
      stage: mhdAutomationRunStage(run.status),
      date: mhdFormatDateTime(run.startedAt),
      owner: run.ruleName,
      cells: {
        run: run.referenceId,
        rule: run.ruleName,
        event: run.eventTypeKey,
        started: mhdFormatDateTime(run.startedAt),
        steps: `${run.stepsSucceeded} of ${run.stepsTotal}`,
        status: statusLabel,
      },
      sortCells: { started: run.startedAt },
    };
  });
}
