import { describe, expect, it } from 'vitest';

import { MHD_NAV_GROUPS, mhdVisibleNavGroups } from '../mhdNav';

describe('mhdNav', () => {
  it('keeps the specified group and item order', () => {
    expect(MHD_NAV_GROUPS.map((group) => group.label)).toEqual([
      'People & Company',
      'Work',
      'Time & Cases',
      'Records',
      'Oversight',
      'Security',
    ]);
    expect(MHD_NAV_GROUPS[0].items.map((item) => item.label)).toEqual(['Company', 'People']);
    expect(MHD_NAV_GROUPS[1].items.map((item) => item.label)).toEqual([
      'Activities',
      'Tasks',
      'Calendar',
      'Communications',
    ]);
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
});
