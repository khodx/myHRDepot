import { describe, expect, it } from 'vitest';

import { MHD_NAV_GROUPS, mhdFindNavItem, mhdVisibleNavGroups } from '../mhdNav';

describe('mhdNav', () => {
  it('keeps the specified group and item order', () => {
    expect(MHD_NAV_GROUPS.map((group) => group.label)).toEqual([
      'People & Company',
      'Work',
      'Security',
    ]);
    expect(MHD_NAV_GROUPS[0].items.map((item) => item.label)).toEqual(['Company', 'People']);
    expect(MHD_NAV_GROUPS[1].items.map((item) => item.label)).toEqual([
      'Activities',
      'Tasks',
      'Automations',
      'Run History',
    ]);
    expect(MHD_NAV_GROUPS[2].items.map((item) => item.label)).toEqual(['Users']);
  });

  it('filters restricted items and drops empty groups', () => {
    const visible = mhdVisibleNavGroups(['Viewer']);

    expect(visible.some((group) => group.label === 'Security')).toBe(false);
    expect(visible.flatMap((group) => group.items).some((item) => item.label === 'People')).toBe(
      false,
    );
    expect(
      visible.flatMap((group) => group.items).some((item) => item.label === 'Activities'),
    ).toBe(true);
  });

  it('shows Automations and Run History only to the roles the automation RPCs admit', () => {
    const labels = (roles: Parameters<typeof mhdVisibleNavGroups>[0]) =>
      mhdVisibleNavGroups(roles)
        .flatMap((group) => group.items)
        .map((item) => item.label);
    for (const role of ['Platform Admin', 'HR Partner', 'Client Admin'] as const) {
      expect(labels([role])).toEqual(expect.arrayContaining(['Automations', 'Run History']));
    }
    for (const role of ['HR Admin', 'Director', 'Employee', 'Viewer'] as const) {
      expect(labels([role])).not.toContain('Automations');
      expect(labels([role])).not.toContain('Run History');
    }
  });

  it('matches the most specific nav item, so run pages are Run History not Automations', () => {
    expect(mhdFindNavItem('/automations')?.label).toBe('Automations');
    expect(mhdFindNavItem('/automations/rules/abc')?.label).toBe('Automations');
    expect(mhdFindNavItem('/automations/runs')?.label).toBe('Run History');
    expect(mhdFindNavItem('/automations/runs/abc')?.label).toBe('Run History');
  });
});
