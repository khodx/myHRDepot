import { describe, expect, it } from 'vitest';

import {
  mhdAutomationRunStage,
  mhdAutomationRulesToListRows,
  mhdAutomationRunsToListRows,
  mhdAutomationStatusLabel,
} from '../mhdAutomationListRows';
import type { MhdAutomationRuleSummary, MhdAutomationRunSummary } from '../Types';

const rule = (over: Partial<MhdAutomationRuleSummary> = {}): MhdAutomationRuleSummary => ({
  id: 'r1',
  referenceId: 'AUT-0001',
  companyId: 'c1',
  eventTypeKey: 'RECRUITING_OFFER_ACCEPTED',
  eventLabel: 'Offer Accepted',
  name: 'New Hire: Start Onboarding',
  description: null,
  isActive: false,
  maxSensitivity: 'STANDARD',
  authoredBy: 'u1',
  authorizedBy: null,
  authorizedAt: null,
  actionCount: 3,
  conditionCount: 0,
  lastRunAt: null,
  createdAt: '2026-11-01T10:00:00Z',
  ...over,
});

const run = (over: Partial<MhdAutomationRunSummary> = {}): MhdAutomationRunSummary => ({
  id: 'x1',
  referenceId: 'RUN-0001',
  ruleId: 'r1',
  ruleName: 'New Hire: Start Onboarding',
  eventId: 'e1',
  eventTypeKey: 'RECRUITING_OFFER_ACCEPTED',
  eventReferenceId: 'EVT-0001',
  sensitivityLevel: 'STANDARD',
  status: 'SUCCEEDED',
  matched: true,
  startedAt: '2026-11-02T09:00:00Z',
  finishedAt: '2026-11-02T09:00:01Z',
  errorText: null,
  stepsTotal: 3,
  stepsSucceeded: 3,
  stepsFailed: 0,
  ...over,
});

describe('automation list rows', () => {
  it('shows an unarmed rule as Inactive and an armed one as Active', () => {
    const [off] = mhdAutomationRulesToListRows([rule()]);
    const [on] = mhdAutomationRulesToListRows([rule({ isActive: true })]);
    expect(off.statusLabel).toBe('Inactive');
    expect(off.stage).toBe('open');
    expect(off.cells?.lastRun).toBe('Never');
    expect(on.statusLabel).toBe('Active');
    expect(on.stage).toBe('done');
  });

  it('flags failed and blocked runs for attention, in-flight runs as open, the rest as done', () => {
    expect(mhdAutomationRunStage('FAILED')).toBe('act');
    expect(mhdAutomationRunStage('BLOCKED')).toBe('act');
    expect(mhdAutomationRunStage('RUNNING')).toBe('open');
    expect(mhdAutomationRunStage('PENDING')).toBe('open');
    expect(mhdAutomationRunStage('SUCCEEDED')).toBe('done');
    expect(mhdAutomationRunStage('SKIPPED')).toBe('done');
  });

  it('reports steps and a readable status on run rows', () => {
    const [row] = mhdAutomationRunsToListRows([run({ status: 'FAILED', stepsSucceeded: 1 })]);
    expect(row.cells?.steps).toBe('1 of 3');
    expect(row.statusLabel).toBe('Failed');
    expect(mhdAutomationStatusLabel('SUCCEEDED')).toBe('Succeeded');
  });
});
