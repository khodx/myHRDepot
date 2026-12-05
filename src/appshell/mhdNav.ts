import type { MhdAuthRoleName } from '@/features/authentication/Types';
import type { MhdIconName } from '@/components/ui/MhdIcon';
import { mhdCanAccessRoute } from './mhdRouteAccess';

export interface MhdNavItem {
  key: string;
  label: string;
  path: string;
  icon: MhdIconName;
  count?: number;
}

export interface MhdNavGroup {
  label: string;
  items: MhdNavItem[];
}

export const MHD_NAV_GROUPS: MhdNavGroup[] = [
  {
    label: 'People & Company',
    items: [
      { key: 'company', label: 'Company', path: '/companies', icon: 'company' },
      { key: 'people', label: 'People', path: '/people', icon: 'people' },
    ],
  },
  {
    label: 'Work',
    items: [
      { key: 'activities', label: 'Activities', path: '/activities', icon: 'activities' },
      { key: 'tasks', label: 'Tasks', path: '/tasks', icon: 'tasks' },
    ],
  },
  {
    label: 'Security',
    items: [{ key: 'users', label: 'Users', path: '/users', icon: 'users' }],
  },
];

export function mhdVisibleNavGroups(roles: MhdAuthRoleName[]): MhdNavGroup[] {
  return MHD_NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => mhdCanAccessRoute(item.path, roles)),
  })).filter((group) => group.items.length > 0);
}

export function mhdFindNavItem(pathname: string): MhdNavItem | undefined {
  return MHD_NAV_GROUPS.flatMap((group) => group.items).find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`),
  );
}
