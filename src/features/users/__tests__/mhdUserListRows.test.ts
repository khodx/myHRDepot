import { describe, expect, it } from 'vitest';

import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdPlatformUser } from '../Types';
import { mhdPlatformUserToListRow } from '../mhdUserListRows';

const user: MhdPlatformUser = {
  id: 'user-1',
  email: 'alex@example.com',
  companyId: 'company-1',
  companyName: 'Acme Inc.',
  isAdmin: true,
  personId: 'person-1',
  personDisplayName: 'Alex Smith',
  deactivatedAt: null,
  deactivatedBy: null,
  createdAt: '2026-01-15T12:00:00.000Z',
  updatedAt: '2026-01-15T12:00:00.000Z',
};

describe('mhdPlatformUserToListRow', () => {
  it('maps an active user', () => {
    expect(mhdPlatformUserToListRow(user)).toEqual({
      id: 'user-1',
      name: 'Alex Smith',
      detail: 'alex@example.com · Acme Inc.',
      statusLabel: 'Active',
      stage: 'done',
      date: mhdFormatDate(user.createdAt),
      owner: '—',
    });
  });

  it('uses email and placeholders for missing fields', () => {
    expect(
      mhdPlatformUserToListRow({
        ...user,
        companyName: null,
        personDisplayName: null,
        deactivatedAt: '2026-02-01T00:00:00.000Z',
      }),
    ).toMatchObject({
      name: 'alex@example.com',
      detail: 'alex@example.com · —',
      statusLabel: 'Deactivated',
      stage: 'act',
    });
  });
});
