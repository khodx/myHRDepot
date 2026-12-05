import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useMhdAuth } from '@/features/authentication/Hook';
import { mhdCanAccessRoute } from './mhdRouteAccess';

export function MhdRouteGuard() {
  const location = useLocation();
  const { roles } = useMhdAuth();

  if (!mhdCanAccessRoute(location.pathname, roles)) return <Navigate to="/" replace />;
  return <Outlet />;
}
