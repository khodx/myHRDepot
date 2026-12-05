import { describe, expect, it } from 'vitest';
import {
  MHD_IMPERSONATION_ALLOWED_ROLES,
  mhdGetImpersonationTier,
} from '../mhdImpersonationTiers';

describe('impersonation tiers', () => {
  it('decides the tier from the real account, highest first', () => {
    expect(mhdGetImpersonationTier({ realIsAdmin: true, realRoleNames: ['Employee'] })).toBe(
      'platform-admin',
    );
    expect(mhdGetImpersonationTier({ realIsAdmin: false, realRoleNames: ['Client Admin'] })).toBe(
      'client-admin',
    );
    expect(mhdGetImpersonationTier({ realIsAdmin: false, realRoleNames: ['HR Partner'] })).toBe(
      'hr-partner',
    );
  });

  it('offers nothing to every other account', () => {
    for (const role of ['HR Admin', 'Manager', 'Employee', 'Viewer'] as const) {
      expect(mhdGetImpersonationTier({ realIsAdmin: false, realRoleNames: [role] })).toBeNull();
    }
    expect(mhdGetImpersonationTier(null)).toBeNull();
  });

  it('gives a Platform Admin all 14 roles and narrower tiers never include Platform Admin', () => {
    expect(new Set(MHD_IMPERSONATION_ALLOWED_ROLES['platform-admin']).size).toBe(14);
    expect(MHD_IMPERSONATION_ALLOWED_ROLES['client-admin']).not.toContain('Platform Admin');
    expect(MHD_IMPERSONATION_ALLOWED_ROLES['hr-partner']).not.toContain('Platform Admin');
    expect(MHD_IMPERSONATION_ALLOWED_ROLES['hr-partner']).not.toContain('Client Admin');
  });
});
