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
      { key: 'calendar', label: 'Calendar', path: '/calendar', icon: 'calendar' },
      {
        key: 'communications',
        label: 'Communications',
        path: '/communications',
        icon: 'communications',
      },
    ],
  },
  {
    label: 'Time & Cases',
    items: [
      { key: 'attendance', label: 'Attendance Tracking', path: '/attendance', icon: 'attendance' },
      { key: 'conduct', label: 'Corrective Action', path: '/conduct', icon: 'corrective-action' },
    ],
  },
  {
    label: 'Records',
    items: [
      { key: 'documents', label: 'Documents', path: '/documents', icon: 'documents' },
      { key: 'attachments', label: 'Attachments', path: '/attachments', icon: 'attachments' },
      { key: 'esignature', label: 'E-Signature', path: '/esignature', icon: 'e-signature' },
    ],
  },
  {
    label: 'Oversight',
    items: [
      { key: 'audit', label: 'Audit', path: '/audit-reports', icon: 'audit' },
      { key: 'compliance', label: 'Compliance', path: '/compliance', icon: 'compliance' },
    ],
  },
  {
    label: 'Security',
    items: [{ key: 'security', label: 'Security', path: '/users', icon: 'security' }],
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
