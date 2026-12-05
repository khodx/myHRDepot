import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { MhdButton } from '@/components/ui/MhdButton';
import { useMhdAuth } from '../Hook';
import type { MhdTotpEnrollment } from '../Types';
import { MhdMfaCodeForm } from './MhdMfaCodeForm';
import '@/styles/mhd-auth.css';

type MhdEnrollStep =
  | { kind: 'loading' }
  | { kind: 'failed'; message: string }
  | { kind: 'scan'; enrollment: MhdTotpEnrollment }
  | { kind: 'recovery'; codes: string[] };

export function MhdEnrollMfaPage() {
  const navigate = useNavigate();
  const { enrollTotpFactor, verifyTotpFactor, generateMfaRecoveryCodes, signOut } = useMhdAuth();
  const [step, setStep] = useState<MhdEnrollStep>({ kind: 'loading' });

  useEffect(() => {
    let isMounted = true;
    enrollTotpFactor()
      .then((enrollment) => {
        if (isMounted) setStep({ kind: 'scan', enrollment });
      })
      .catch((error: unknown) => {
        if (!isMounted) return;
        const message = error instanceof Error ? error.message : 'Unable to start enrollment.';
        setStep({ kind: 'failed', message });
      });
    return () => {
      isMounted = false;
    };
  }, [enrollTotpFactor]);

  const verify = async (enrollment: MhdTotpEnrollment, code: string) => {
    await verifyTotpFactor(enrollment.factorId, code);
    setStep({ kind: 'recovery', codes: await generateMfaRecoveryCodes() });
  };

  return (
    <main className="mhd-auth-page">
      <section className="mhd-auth-panel mhd-auth-panel--wide" aria-labelledby="mfa-heading">
        <div className="brand">
          my<b>HR</b>Depot
        </div>
        <h1 id="mfa-heading">Set Up Two-Step Verification</h1>
        {step.kind === 'loading' && <p>Preparing your authenticator setup…</p>}
        {step.kind === 'failed' && (
          <p role="alert" className="mhd-auth-error">
            {step.message}
          </p>
        )}
        {step.kind === 'scan' && (
          <div className="mhd-auth-split">
            <div className="mhd-auth-qrcol">
              <img
                className="mhd-auth-qr"
                src={step.enrollment.qrCodeSvg}
                alt="Authenticator setup QR code"
              />
              <p>
                Cannot scan? Enter this key instead: <code>{step.enrollment.secret}</code>
              </p>
            </div>
            <div>
              <p>
                Scan the code with an authenticator app, then enter the six-digit code it shows.
              </p>
              <MhdMfaCodeForm
                submitLabel="Verify And Continue"
                onSubmitCode={(code) => verify(step.enrollment, code)}
              />
            </div>
          </div>
        )}
        {step.kind === 'recovery' && (
          <>
            <p>
              Save these recovery codes somewhere safe. Each works once if you lose your
              authenticator, and they will not be shown again.
            </p>
            <ul className="mhd-auth-codes">
              {step.codes.map((code) => (
                <li key={code}>
                  <code>{code}</code>
                </li>
              ))}
            </ul>
            <MhdButton variant="primary" onClick={() => navigate('/', { replace: true })}>
              I Have Saved My Codes
            </MhdButton>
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
