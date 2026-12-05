import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { MhdButton } from '@/components/ui/MhdButton';

const MHD_TOTP_CODE_LENGTH = 6;

const codeSchema = z.object({
  code: z.string().regex(new RegExp(`^\\d{${MHD_TOTP_CODE_LENGTH}}$`), {
    message: `Enter the ${MHD_TOTP_CODE_LENGTH}-digit code from your authenticator app.`,
  }),
});

type MhdMfaCodeInput = z.infer<typeof codeSchema>;

export interface MhdMfaCodeFormProps {
  submitLabel: string;
  onSubmitCode: (code: string) => Promise<void>;
}

/** The one-time-code entry shared by the enrollment and challenge pages. */
export function MhdMfaCodeForm({ submitLabel, onSubmitCode }: MhdMfaCodeFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MhdMfaCodeInput>({ resolver: zodResolver(codeSchema) });

  const onSubmit = async ({ code }: MhdMfaCodeInput) => {
    setServerError(null);
    try {
      await onSubmitCode(code);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Unable to verify the code.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="mfa-code">Authentication Code</label>
      <input
        id="mfa-code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={MHD_TOTP_CODE_LENGTH}
        {...register('code')}
      />
      {errors.code && <p className="mhd-auth-error">{errors.code.message}</p>}
      {serverError && (
        <p role="alert" className="mhd-auth-error">
          {serverError}
        </p>
      )}
      <MhdButton type="submit" variant="primary" disabled={isSubmitting}>
        {submitLabel}
      </MhdButton>
    </form>
  );
}
