import type { MhdCurrentUserProfile } from '@/features/authentication/Types';

/**
 * The platform's own operating organisation. Only its Platform Admins may look across every tenant
 * (for example choosing which company's Automations to open). These two values are a fixed business
 * rule, defined once here: SimplyHR is the company that operates the platform, and its staff sign in
 * with a simply-hr.org address.
 */
export const MHD_PLATFORM_OPERATOR_EMAIL_DOMAIN = 'simply-hr.org';
export const MHD_PLATFORM_OPERATOR_COMPANY_NAME = 'SimplyHR';

type MhdPlatformOperatorProfile = Pick<
  MhdCurrentUserProfile,
  'email' | 'companyName' | 'companyIsPlatformOrg' | 'isAdmin'
>;

/**
 * True for a Platform Admin who belongs to the platform operating company, signs in with its email
 * domain, and is not currently viewing as another role. Read from the effective identity, so View As
 * a company-scoped role (which reports that role's company) is never a platform operator.
 */
export function mhdIsPlatformOperator(
  profile: MhdPlatformOperatorProfile | null | undefined,
): boolean {
  if (!profile) return false;
  return (
    profile.isAdmin &&
    profile.companyIsPlatformOrg &&
    profile.companyName === MHD_PLATFORM_OPERATOR_COMPANY_NAME &&
    profile.email.toLowerCase().endsWith(`@${MHD_PLATFORM_OPERATOR_EMAIL_DOMAIN}`)
  );
}
