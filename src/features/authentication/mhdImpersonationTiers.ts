import type { MhdAuthRoleName, MhdCurrentUserProfile } from './Types';

export type MhdImpersonationTier = 'platform-admin' | 'client-admin' | 'hr-partner';

/**
 * Mirrors the server tiers in mhd_start_impersonation (migration 0197): Platform Admin may view
 * as any of the 14 roles in any company; Client Admin as their own tier and below, forced to their
 * own company; HR Partner as their level and downward, forced to their own company. The server is
 * the authority and rejects anything outside these lists; this only decides what the UI offers.
 */
export const MHD_IMPERSONATION_ALLOWED_ROLES: Record<MhdImpersonationTier, MhdAuthRoleName[]> = {
  'platform-admin': [
    'Platform Admin',
    'Executive Leadership',
    'Director',
    'HR Partner',
    'HR Admin',
    'HR Specialist',
    'HR Coordinator',
    'Client Admin',
    'Manager',
    'Supervisor',
    'Lead',
    'Employee',
    '3rd Party',
    'Viewer',
  ],
  'client-admin': [
    'Executive Leadership',
    'Director',
    'Client Admin',
    'HR Admin',
    'HR Specialist',
    'HR Coordinator',
    'Manager',
    'Supervisor',
    'Lead',
    'Employee',
    '3rd Party',
    'Viewer',
  ],
  'hr-partner': [
    'HR Partner',
    'HR Admin',
    'HR Specialist',
    'HR Coordinator',
    'Manager',
    'Supervisor',
    'Lead',
    'Employee',
    '3rd Party',
    'Viewer',
  ],
};

/**
 * The tier is decided from the REAL account (realIsAdmin / realRoleNames), never the
 * impersonation-overridden roles, so whoever opened the switcher keeps it, and the same choices,
 * while viewing as another role.
 */
export function mhdGetImpersonationTier(
  profile: Pick<MhdCurrentUserProfile, 'realIsAdmin' | 'realRoleNames'> | null,
): MhdImpersonationTier | null {
  if (!profile) return null;
  if (profile.realIsAdmin) return 'platform-admin';
  if (profile.realRoleNames.includes('Client Admin')) return 'client-admin';
  if (profile.realRoleNames.includes('HR Partner')) return 'hr-partner';
  return null;
}
