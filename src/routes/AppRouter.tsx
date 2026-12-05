import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { MhdProtectedRoute } from '@/features/authentication/MhdProtectedRoute';
import { MhdAppsHomePage } from '@/appshell/MhdAppsHomePage';
import { MhdAppShell } from '@/appshell/MhdAppShell';
import { MhdLoginPage } from '@/appshell/MhdLoginPage';
import { MhdModulePlaceholderPage } from '@/appshell/MhdModulePlaceholderPage';
import { MhdRouteGuard } from '@/appshell/MhdRouteGuard';
import { MHD_NAV_GROUPS } from '@/appshell/mhdNav';

export function AppRouter() {
  const modules = MHD_NAV_GROUPS.flatMap((group) => group.items);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<MhdLoginPage />} />
        <Route element={<MhdProtectedRoute />}>
          <Route element={<MhdAppShell />}>
            <Route element={<MhdRouteGuard />}>
              <Route index element={<MhdAppsHomePage />} />
              {modules.map((item) => (
                <Route
                  key={item.path}
                  path={`${item.path.slice(1)}/*`}
                  element={<MhdModulePlaceholderPage label={item.label} />}
                />
              ))}
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
