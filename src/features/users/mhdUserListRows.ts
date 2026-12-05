import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdListRow } from '@/components/ui/mhdListTypes';
import type { MhdPlatformUser } from './Types';

export function mhdPlatformUserToListRow(user: MhdPlatformUser): MhdListRow {
  return {
    id: user.id,
    name: user.personDisplayName || user.email,
    detail: `${user.email} · ${user.companyName || '—'}`,
    statusLabel: user.deactivatedAt ? 'Deactivated' : 'Active',
    stage: user.deactivatedAt ? 'act' : 'done',
    date: mhdFormatDate(user.createdAt),
    owner: '—',
  };
}

export function mhdPlatformUsersToListRows(users: MhdPlatformUser[]): MhdListRow[] {
  return users.map(mhdPlatformUserToListRow);
}
