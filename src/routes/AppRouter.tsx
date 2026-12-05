import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { MhdEnrollMfaPage } from '@/features/authentication/components/MhdEnrollMfaPage';
import { MhdMfaChallengePage } from '@/features/authentication/components/MhdMfaChallengePage';
import { MhdProtectedRoute } from '@/features/authentication/MhdProtectedRoute';
import { MhdAppsHomePage } from '@/appshell/MhdAppsHomePage';
import { MhdAppShell } from '@/appshell/MhdAppShell';
import { MhdLoginPage } from '@/appshell/MhdLoginPage';
import { MhdModulePlaceholderPage } from '@/appshell/MhdModulePlaceholderPage';
import { MhdRouteGuard } from '@/appshell/MhdRouteGuard';
import { MHD_NAV_GROUPS } from '@/appshell/mhdNav';
import { MhdCompaniesPage } from '@/features/companies/components/MhdCompaniesPage';
import { MhdCompanyRecordPage } from '@/features/companies/components/MhdCompanyRecordPage';
import { MhdActivitiesPage } from '@/features/activities/components/MhdActivitiesPage';
import { MhdActivityRecordPage } from '@/features/activities/components/MhdActivityRecordPage';
import { MhdPeoplePage } from '@/features/people/components/MhdPeoplePage';
import { MhdPersonRecordPage } from '@/features/people/components/MhdPersonRecordPage';
import { MhdUsersPage } from '@/features/users/components/MhdUsersPage';
import { MhdUserRecordPage } from '@/features/users/components/MhdUserRecordPage';
import { MhdTasksPage } from '@/features/tasks/components/MhdTasksPage';
import { MhdTaskRecordPage } from '@/features/tasks/components/MhdTaskRecordPage';
import { MhdAutomationsPage } from '@/features/automations/components/MhdAutomationsPage';
import { MhdAutomationRuleRecordPage } from '@/features/automations/components/MhdAutomationRuleRecordPage';
import { MhdAutomationRunRecordPage } from '@/features/automations/components/MhdAutomationRunRecordPage';
import { MhdAutomationRunsPage } from '@/features/automations/components/MhdAutomationRunsPage';

export function AppRouter() {
  const modules = MHD_NAV_GROUPS.flatMap((group) => group.items);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<MhdLoginPage />} />
        <Route element={<MhdProtectedRoute />}>
          <Route path="/enroll-mfa" element={<MhdEnrollMfaPage />} />
          <Route path="/mfa-challenge" element={<MhdMfaChallengePage />} />
          <Route element={<MhdAppShell />}>
            <Route element={<MhdRouteGuard />}>
              <Route index element={<MhdAppsHomePage />} />
              <Route path="companies" element={<MhdCompaniesPage />} />
              <Route path="companies/new" element={<MhdCompanyRecordPage />} />
              <Route path="companies/:companyId" element={<MhdCompanyRecordPage />} />
              <Route path="companies/:companyId/edit" element={<MhdCompanyRecordPage />} />
              <Route path="activities" element={<MhdActivitiesPage />} />
              <Route path="activities/:activityId" element={<MhdActivityRecordPage />} />
              <Route path="people" element={<MhdPeoplePage />} />
              <Route path="people/:personId" element={<MhdPersonRecordPage />} />
              <Route path="users" element={<MhdUsersPage />} />
              <Route path="users/:userId" element={<MhdUserRecordPage />} />
              <Route path="tasks" element={<MhdTasksPage />} />
              <Route path="tasks/:taskId" element={<MhdTaskRecordPage />} />
              <Route path="automations" element={<MhdAutomationsPage />} />
              <Route path="automations/rules/:ruleId" element={<MhdAutomationRuleRecordPage />} />
              <Route path="automations/runs" element={<MhdAutomationRunsPage />} />
              <Route path="automations/runs/:runId" element={<MhdAutomationRunRecordPage />} />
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
