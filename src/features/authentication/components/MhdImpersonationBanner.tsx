import { useMhdAuth } from '../Hook';

/**
 * Full-width strip at the very top of every authenticated page while a "View As" session is
 * active. It sits outside the header so it stays visible whatever the header does.
 */
export function MhdImpersonationBanner() {
  const { profile, endImpersonation } = useMhdAuth();
  const impersonation = profile?.impersonation;
  if (!impersonation?.isImpersonating) return null;

  return (
    <div className="persona-banner" role="status">
      <span>
        Viewing as <b>{impersonation.role}</b>
        {impersonation.companyName ? (
          <>
            {' '}
            in <b>{impersonation.companyName}</b>
          </>
        ) : null}
        {' — '}other users will not see this.
      </span>
      <button type="button" onClick={() => void endImpersonation()}>
        Exit
      </button>
    </div>
  );
}
