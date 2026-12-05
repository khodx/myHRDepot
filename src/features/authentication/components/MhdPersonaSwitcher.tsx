import { useState } from 'react';

import { MhdButton } from '@/components/ui/MhdButton';
import { useMhdAuth } from '../Hook';
import { MHD_IMPERSONATION_ALLOWED_ROLES, mhdGetImpersonationTier } from '../mhdImpersonationTiers';
import type { MhdAuthRoleName, MhdImpersonationCompanyOption } from '../Types';

/**
 * "View As" persona control for the top header. Offered only to accounts whose REAL role allows
 * impersonation (Platform Admin, Client Admin and HR Partner) and shows the persona being viewed.
 * A Platform Admin picks a company for any company-scoped role; the other tiers are forced to their own
 * company by the server.
 */
export function MhdPersonaSwitcher() {
  const { profile, startImpersonation, endImpersonation, listCompaniesForImpersonation } =
    useMhdAuth();
  const [open, setOpen] = useState(false);
  const [companies, setCompanies] = useState<MhdImpersonationCompanyOption[] | null>(null);
  const [pendingRole, setPendingRole] = useState<MhdAuthRoleName | null>(null);
  const [companyId, setCompanyId] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const tier = mhdGetImpersonationTier(profile);
  if (!profile || !tier) return null;

  const allowedRoles = MHD_IMPERSONATION_ALLOWED_ROLES[tier];
  const { impersonation } = profile;

  const close = () => {
    setOpen(false);
    setPendingRole(null);
    setError(null);
  };

  const toggle = async () => {
    if (open) {
      close();
      return;
    }
    setOpen(true);
    setError(null);
    if (tier === 'platform-admin' && !companies) {
      try {
        setCompanies(await listCompaniesForImpersonation());
      } catch (err) {
        setCompanies([]);
        setError(err instanceof Error ? err.message : 'Unable to load companies');
      }
    }
  };

  const run = async (action: () => Promise<void>, failure: string) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      close();
    } catch (err) {
      setError(err instanceof Error ? err.message : failure);
    } finally {
      setBusy(false);
    }
  };

  const pick = (role: MhdAuthRoleName) => {
    if (tier !== 'platform-admin' || role === 'Platform Admin') {
      void run(() => startImpersonation(role, null), 'Unable to start viewing as this role');
      return;
    }
    setPendingRole(role);
    setCompanyId('');
  };

  return (
    <>
      <button
        type="button"
        className="btn persona"
        aria-haspopup="dialog"
        aria-expanded={open}
        title="View the app as another role"
        onClick={() => void toggle()}
      >
        <span className="persona-k">View As</span>
        <b>{impersonation.isImpersonating ? impersonation.role : 'My Role'}</b>
      </button>
      {open && (
        <div className="popwrap" role="presentation" onMouseDown={close}>
          <div
            className="cmd persona-menu"
            role="dialog"
            aria-label="View as another role"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <small>{tier === 'platform-admin' ? 'View As' : 'View As (Within Your Company)'}</small>
            <div className="persona-list">
              {impersonation.isImpersonating && (
                <MhdButton
                  disabled={busy}
                  onClick={() => void run(endImpersonation, 'Unable to exit')}
                >
                  Exit — Back To My Own Role
                </MhdButton>
              )}
              {allowedRoles.map((role) => (
                <button
                  key={role}
                  type="button"
                  className={impersonation.role === role ? 'on' : undefined}
                  disabled={busy}
                  onClick={() => pick(role)}
                >
                  {role}
                </button>
              ))}
            </div>
            {pendingRole && (
              <div className="persona-company">
                <label htmlFor="persona-company-select">Company For {pendingRole}</label>
                <select
                  id="persona-company-select"
                  value={companyId}
                  onChange={(event) => setCompanyId(event.target.value)}
                >
                  <option value="">Select A Company…</option>
                  {(companies ?? []).map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.companyName}
                    </option>
                  ))}
                </select>
                <MhdButton
                  variant="primary"
                  disabled={busy || !companyId}
                  onClick={() =>
                    void run(
                      () => startImpersonation(pendingRole, companyId),
                      'Unable to start viewing as this role',
                    )
                  }
                >
                  Start Viewing As {pendingRole}
                </MhdButton>
              </div>
            )}
            {error && <p className="persona-error" role="alert">{error}</p>}
          </div>
        </div>
      )}
    </>
  );
}
