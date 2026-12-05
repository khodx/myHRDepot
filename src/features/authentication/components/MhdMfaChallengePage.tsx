import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

import { useMhdAuth } from '../Hook';
import type { MhdMfaFactor } from '../Types';
import { MhdMfaCodeForm } from './MhdMfaCodeForm';
import '@/styles/mhd-auth.css';

interface MhdChallengeRedirectState {
  from?: { pathname?: string; search?: string };
}

export function MhdMfaChallengePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { listMfaFactors, verifyTotpFactor, signOut } = useMhdAuth();
  const [factor, setFactor] = useState<MhdMfaFactor | null | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    listMfaFactors()
      .then((factors) => {
        if (isMounted) setFactor(factors.find((item) => item.status === 'verified') ?? null);
      })
      .catch((error: unknown) => {
        if (!isMounted) return;
        setLoadError(error instanceof Error ? error.message : 'Unable to load your authenticator.');
      });
    return () => {
      isMounted = false;
    };
  }, [listMfaFactors]);

  if (factor === null) return <Navigate to="/enroll-mfa" replace />;

  const from = (location.state as MhdChallengeRedirectState | null)?.from;
  const destination = `${from?.pathname ?? '/'}${from?.search ?? ''}`;

  return (
    <main className="mhd-auth-page">
      <section className="mhd-auth-panel" aria-labelledby="challenge-heading">
        <div className="brand">
          my<b>HR</b>Depot
        </div>
        <h1 id="challenge-heading">Two-Step Verification</h1>
        {loadError && (
          <p role="alert" className="mhd-auth-error">
            {loadError}
          </p>
        )}
        {factor && (
          <>
            <p>Enter the six-digit code from your authenticator app.</p>
            <MhdMfaCodeForm
              submitLabel="Verify"
              onSubmitCode={async (code) => {
                await verifyTotpFactor(factor.id, code);
                navigate(destination, { replace: true });
              }}
            />
          </>
        )}
        <p>
          <button type="button" className="mhd-auth-link" onClick={() => void signOut()}>
            Sign Out
          </button>
        </p>
      </section>
    </main>
  );
}
