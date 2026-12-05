import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Navigate, useNavigate } from 'react-router-dom';
import { z } from 'zod';

import { MhdButton } from '@/components/ui/MhdButton';
import { useMhdAuth } from '@/features/authentication/Hook';
import type { MhdLoginInput } from '@/features/authentication/Types';
import '@/styles/mhd-auth.css';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
});

export function MhdLoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading, signIn } = useMhdAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MhdLoginInput>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    if (isAuthenticated) navigate('/', { replace: true });
  }, [isAuthenticated, navigate]);

  if (isLoading) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;

  const onSubmit = async (input: MhdLoginInput) => {
    setServerError(null);
    try {
      await signIn(input);
      navigate('/', { replace: true });
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Unable to sign in.');
    }
  };

  return (
    <main className="mhd-auth-page">
      <section className="mhd-auth-panel" aria-labelledby="login-heading">
        <div className="brand">
          my<b>HR</b>Depot
        </div>
        <h1 id="login-heading">Sign in</h1>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" {...register('email')} />
          {errors.email && <p className="mhd-auth-error">{errors.email.message}</p>}
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            {...register('password')}
          />
          {errors.password && <p className="mhd-auth-error">{errors.password.message}</p>}
          {serverError && (
            <p role="alert" className="mhd-auth-error">
              {serverError}
            </p>
          )}
          <MhdButton type="submit" variant="primary" disabled={isSubmitting}>
            Sign In
          </MhdButton>
        </form>
      </section>
    </main>
  );
}
