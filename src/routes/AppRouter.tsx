import { Suspense } from 'react';
import type { Location } from 'react-router-dom';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MhdProtectedRoute } from '@/features/authentication/MhdProtectedRoute';
import { MhdRoleGuardedRoute } from '@/appshell/MhdRoleGuardedRoute';
import { MhdAppShell } from '@/appshell/MhdAppShell';
import { MhdPlaceholderPage } from '@/appshell/MhdPlaceholderPage';
import { PublicLayout } from '@/layouts/PublicLayout';

function placeholderPage(name: string) {
  return function Placeholder(_props: Record<string, unknown>) {
    return <MhdPlaceholderPage name={name} />;
  };
}

// Auth pages (scaffold's existing authentication feature — canonical)
const MhdLoginPage = placeholderPage('MhdLoginPage');
const MhdForgotPasswordPage = placeholderPage('MhdForgotPasswordPage');
const MhdResetPasswordPage = placeholderPage('MhdResetPasswordPage');
const MhdAuthCallbackPage = placeholderPage('MhdAuthCallbackPage');
const MhdCompleteProfilePage = placeholderPage('MhdCompleteProfilePage');
const MhdEnrollMfaPage = placeholderPage('MhdEnrollMfaPage');
const MhdMfaChallengePage = placeholderPage('MhdMfaChallengePage');
const MhdAccountSecurityPage = placeholderPage('MhdAccountSecurityPage');

// App pages
const MhdDashboardPage = placeholderPage('MhdDashboardPage');
const MhdLegalSearchPage = placeholderPage('MhdLegalSearchPage');
const MhdKnowledgeCenterPage = placeholderPage('MhdKnowledgeCenterPage');
const MhdKnowledgeCenterArticlePage = placeholderPage('MhdKnowledgeCenterArticlePage');
const MhdFunctionsReferencePage = placeholderPage('MhdFunctionsReferencePage');
const MhdKnowledgeCenterAdminEditorPage = placeholderPage('MhdKnowledgeCenterAdminEditorPage');
const MhdKnowledgeCenterCompanyGuidancePage = placeholderPage('MhdKnowledgeCenterCompanyGuidancePage');
const MhdKnowledgeCenterFeaturesPage = placeholderPage('MhdKnowledgeCenterFeaturesPage');
const MhdCalculatorPage = placeholderPage('MhdCalculatorPage');
const MhdTasksPage = placeholderPage('MhdTasksPage');
const MhdTaskFormPage = placeholderPage('MhdTaskFormPage');
const MhdTaskDetailPage = placeholderPage('MhdTaskDetailPage');
const MhdSubtaskDetailPage = placeholderPage('MhdSubtaskDetailPage');
const MhdTaskNotesPage = placeholderPage('MhdTaskNotesPage');
const MhdActivitiesPage = placeholderPage('MhdActivitiesPage');
const MhdCalendarPage = placeholderPage('MhdCalendarPage');
const MhdCommandCenterPage = placeholderPage('MhdCommandCenterPage');
const MhdActivityDetailPage = placeholderPage('MhdActivityDetailPage');
const MhdActivityMessagesPage = placeholderPage('MhdActivityMessagesPage');
const MhdTaskActivitiesPage = placeholderPage('MhdTaskActivitiesPage');
const MhdTaskAttachmentsPage = placeholderPage('MhdTaskAttachmentsPage');
const MhdTaskReportsPage = placeholderPage('MhdTaskReportsPage');
const MhdTaskMessagesPage = placeholderPage('MhdTaskMessagesPage');
const MhdTaskDashboardReportPage = placeholderPage('MhdTaskDashboardReportPage');
const MhdTaskAuditPage = placeholderPage('MhdTaskAuditPage');
const MhdAuditReportsPage = placeholderPage('MhdAuditReportsPage');
const MhdDocumentRetentionSchedulesPage = placeholderPage('MhdDocumentRetentionSchedulesPage');
const MhdDocumentsPage = placeholderPage('MhdDocumentsPage');
const MhdFormsPage = placeholderPage('MhdFormsPage');
const MhdFormDetailPage = placeholderPage('MhdFormDetailPage');
const MhdFormBuilderPage = placeholderPage('MhdFormBuilderPage');
const MhdFormRendererPage = placeholderPage('MhdFormRendererPage');
const MhdFormModalRoute = placeholderPage('MhdFormModalRoute');
const MhdFormSubmissionsPage = placeholderPage('MhdFormSubmissionsPage');
const MhdFormLibraryPage = placeholderPage('MhdFormLibraryPage');
const MhdPropertyPage = placeholderPage('MhdPropertyPage');
const MhdPropertyDetailPage = placeholderPage('MhdPropertyDetailPage');
const MhdEsignaturePage = placeholderPage('MhdEsignaturePage');
const MhdEsignatureDetailPage = placeholderPage('MhdEsignatureDetailPage');
const MhdPublicSigningPage = placeholderPage('MhdPublicSigningPage');
const MhdCertificateVerificationPage = placeholderPage('MhdCertificateVerificationPage');
const MhdCommunicationsPage = placeholderPage('MhdCommunicationsPage');
const MhdAnnouncementsPage = placeholderPage('MhdAnnouncementsPage');
const MhdAnnouncementFormPage = placeholderPage('MhdAnnouncementFormPage');
const MhdAnnouncementDetailPage = placeholderPage('MhdAnnouncementDetailPage');
const MhdMessagingPage = placeholderPage('MhdMessagingPage');
const MhdCorrespondenceInboxPage = placeholderPage('MhdCorrespondenceInboxPage');
const MhdCorrespondenceAliasSettingsPage = placeholderPage('MhdCorrespondenceAliasSettingsPage');
const MhdSystemAlertsPage = placeholderPage('MhdSystemAlertsPage');
const MhdAutomationsPage = placeholderPage('MhdAutomationsPage');
const MhdCategoryLandingPage = placeholderPage('MhdCategoryLandingPage');
const MhdWizardsPage = placeholderPage('MhdWizardsPage');
const MhdAutomationRuleDetailPage = placeholderPage('MhdAutomationRuleDetailPage');
const MhdAutomationRunDetailPage = placeholderPage('MhdAutomationRunDetailPage');
const MhdAdminSettingsPage = placeholderPage('MhdAdminSettingsPage');
const MhdLabPage = placeholderPage('MhdLabPage');
const MhdEmployeeFilesPage = placeholderPage('MhdEmployeeFilesPage');
const MhdEmployeeFileCabinetPage = placeholderPage('MhdEmployeeFileCabinetPage');
const MhdEmployeeFileRequirementsPage = placeholderPage('MhdEmployeeFileRequirementsPage');
const MhdEmployeeFileNewRecordPage = placeholderPage('MhdEmployeeFileNewRecordPage');
const MhdPeoplePage = placeholderPage('MhdPeoplePage');
const MhdOrgChartPage = placeholderPage('MhdOrgChartPage');
const MhdPersonFormPage = placeholderPage('MhdPersonFormPage');
const MhdPersonDetailPage = placeholderPage('MhdPersonDetailPage');
const MhdUsersPage = placeholderPage('MhdUsersPage');
const MhdUserInvitePage = placeholderPage('MhdUserInvitePage');
const MhdUserDetailPage = placeholderPage('MhdUserDetailPage');
const MhdUserFormPage = placeholderPage('MhdUserFormPage');
const MhdCompaniesPage = placeholderPage('MhdCompaniesPage');
const MhdCompanyFormPage = placeholderPage('MhdCompanyFormPage');
const MhdCompanyDetailPage = placeholderPage('MhdCompanyDetailPage');
const MhdApprovalsPage = placeholderPage('MhdApprovalsPage');
const MhdApprovalDetailPage = placeholderPage('MhdApprovalDetailPage');
const MhdPerformancePage = placeholderPage('MhdPerformancePage');
const MhdReviewDetailPage = placeholderPage('MhdReviewDetailPage');
const MhdCoachingPlanDetailPage = placeholderPage('MhdCoachingPlanDetailPage');
const MhdFeedbackInvitationsPage = placeholderPage('MhdFeedbackInvitationsPage');
const MhdReviewTemplatesPage = placeholderPage('MhdReviewTemplatesPage');
const MhdFeedbackSettingsPage = placeholderPage('MhdFeedbackSettingsPage');
const MhdOnboardingIndexPage = placeholderPage('MhdOnboardingIndexPage');
const MhdOnboardingPersonPage = placeholderPage('MhdOnboardingPersonPage');
const MhdOffboardingPage = placeholderPage('MhdOffboardingPage');
const MhdOffboardingCaseDetailPage = placeholderPage('MhdOffboardingCaseDetailPage');
const MhdConductPage = placeholderPage('MhdConductPage');
const MhdConductCaseDetailPage = placeholderPage('MhdConductCaseDetailPage');
const MhdSchedulePage = placeholderPage('MhdSchedulePage');
const MhdScheduleTemplatesPage = placeholderPage('MhdScheduleTemplatesPage');
const MhdScheduleTemplatePage = placeholderPage('MhdScheduleTemplatePage');
const MhdAttendancePage = placeholderPage('MhdAttendancePage');
const MhdAttendancePolicyPage = placeholderPage('MhdAttendancePolicyPage');
const MhdJobsPage = placeholderPage('MhdJobsPage');
const MhdJobDescriptionWizard = placeholderPage('MhdJobDescriptionWizard');
const MhdCompensationClassificationWizard = placeholderPage('MhdCompensationClassificationWizard');
const MhdContractorClassificationWizard = placeholderPage('MhdContractorClassificationWizard');
const MhdCompetencyLibraryPage = placeholderPage('MhdCompetencyLibraryPage');
const MhdJobDescriptionDisclaimersPage = placeholderPage('MhdJobDescriptionDisclaimersPage');
const MhdJobDetailPage = placeholderPage('MhdJobDetailPage');
const MhdMyJobPage = placeholderPage('MhdMyJobPage');
const MhdMileagePage = placeholderPage('MhdMileagePage');
const MhdMileageClaimDetailPage = placeholderPage('MhdMileageClaimDetailPage');
const MhdLeavesPage = placeholderPage('MhdLeavesPage');
const MhdLeaveTypeLibraryPage = placeholderPage('MhdLeaveTypeLibraryPage');
const MhdLeavePolicySettingsPage = placeholderPage('MhdLeavePolicySettingsPage');
const MhdLeaveCaseDetailPage = placeholderPage('MhdLeaveCaseDetailPage');
const MhdLeaveIntakeWizard = placeholderPage('MhdLeaveIntakeWizard');
const MhdLeaveCaseMessagesPage = placeholderPage('MhdLeaveCaseMessagesPage');
const MhdLeaveCaseCorrespondencePage = placeholderPage('MhdLeaveCaseCorrespondencePage');
const MhdAccommodationIntakeWizard = placeholderPage('MhdAccommodationIntakeWizard');
const MhdAccommodationsPage = placeholderPage('MhdAccommodationsPage');
const MhdAccommodationOptionCatalogPage = placeholderPage('MhdAccommodationOptionCatalogPage');
const MhdAccommodationCaseDetailPage = placeholderPage('MhdAccommodationCaseDetailPage');
const MhdCertificatesPage = placeholderPage('MhdCertificatesPage');
const MhdAccommodationCaseMessagesPage = placeholderPage('MhdAccommodationCaseMessagesPage');
const MhdAccommodationCaseCorrespondencePage = placeholderPage('MhdAccommodationCaseCorrespondencePage');
const MhdSafetyModulePage = placeholderPage('MhdSafetyModulePage');
const MhdOshaAnnualSummaryPage = placeholderPage('MhdOshaAnnualSummaryPage');
const MhdInvestigationsPage = placeholderPage('MhdInvestigationsPage');
const MhdInvestigationCaseDetailPage = placeholderPage('MhdInvestigationCaseDetailPage');
const MhdGrievancesPage = placeholderPage('MhdGrievancesPage');
const MhdGrievanceDetailPage = placeholderPage('MhdGrievanceDetailPage');
const MhdMyGrievancesPage = placeholderPage('MhdMyGrievancesPage');
const MhdTrainingPage = placeholderPage('MhdTrainingPage');
const MhdMyTrainingRoutePage = placeholderPage('MhdMyTrainingRoutePage');
const MhdTrainingCourseShellPage = placeholderPage('MhdTrainingCourseShellPage');
const MhdTrainingCurriculaPage = placeholderPage('MhdTrainingCurriculaPage');
const MhdTrainingProgramsPage = placeholderPage('MhdTrainingProgramsPage');
const MhdTrainingTemplatesPage = placeholderPage('MhdTrainingTemplatesPage');
const MhdTrainingLeaderboardPage = placeholderPage('MhdTrainingLeaderboardPage');
const MhdAssessmentAdminPage = placeholderPage('MhdAssessmentAdminPage');
const MhdIltSessionAdminPage = placeholderPage('MhdIltSessionAdminPage');
const MhdComplianceAdminPage = placeholderPage('MhdComplianceAdminPage');
const MhdEngagementAdminPage = placeholderPage('MhdEngagementAdminPage');
const MhdLifecycleAccessAdminPage = placeholderPage('MhdLifecycleAccessAdminPage');
const MhdTrainingCourseDetailPage = placeholderPage('MhdTrainingCourseDetailPage');
const MhdHandbookNewPage = placeholderPage('MhdHandbookNewPage');
const MhdHandbooksPage = placeholderPage('MhdHandbooksPage');
const MhdHandbookSectionLibraryPage = placeholderPage('MhdHandbookSectionLibraryPage');
const MhdHandbookDetailPage = placeholderPage('MhdHandbookDetailPage');
const MhdMyHandbooksRoutePage = placeholderPage('MhdMyHandbooksRoutePage');
const MhdChecklistLibraryPage = placeholderPage('MhdChecklistLibraryPage');
const MhdMyChecklistsPage = placeholderPage('MhdMyChecklistsPage');
const MhdChecklistInstanceDetailPage = placeholderPage('MhdChecklistInstanceDetailPage');
const MhdPolicyLibraryPage = placeholderPage('MhdPolicyLibraryPage');
const MhdMyPoliciesPage = placeholderPage('MhdMyPoliciesPage');
const MhdMemorandumsPage = placeholderPage('MhdMemorandumsPage');
const MhdMyMemorandumsPage = placeholderPage('MhdMyMemorandumsPage');
const MhdRecruitingRoutePage = placeholderPage('MhdRecruitingRoutePage');
const MhdRequisitionDetailRoutePage = placeholderPage('MhdRequisitionDetailRoutePage');
const MhdRequisitionPipelineRoutePage = placeholderPage('MhdRequisitionPipelineRoutePage');
const MhdRequisitionInterviewGuideRoutePage = placeholderPage('MhdRequisitionInterviewGuideRoutePage');
const MhdApplicationDetailRoutePage = placeholderPage('MhdApplicationDetailRoutePage');
const MhdApplicationCorrespondencePage = placeholderPage('MhdApplicationCorrespondencePage');
const MhdApplicationInterviewsRoutePage = placeholderPage('MhdApplicationInterviewsRoutePage');
const MhdApplicationEvaluationRoutePage = placeholderPage('MhdApplicationEvaluationRoutePage');
const MhdApplicationOfferRoutePage = placeholderPage('MhdApplicationOfferRoutePage');
const MhdInterviewWorksheetRoutePage = placeholderPage('MhdInterviewWorksheetRoutePage');
const MhdQuestionBankRoutePage = placeholderPage('MhdQuestionBankRoutePage');
const MhdEeoReportRoutePage = placeholderPage('MhdEeoReportRoutePage');
const MhdApplyPage = placeholderPage('MhdApplyPage');
const MhdNotFoundPage = placeholderPage('MhdNotFoundPage');

export function AppRouter() {
  return (
    <BrowserRouter>
      <MhdAppRoutes />
    </BrowserRouter>
  );
}

function MhdRouteFallback() {
  return (
    <div
      className="flex min-h-[240px] items-center justify-center text-sm text-muted-foreground"
      role="status"
      aria-live="polite"
    >
      Loading...
    </div>
  );
}

/**
 * React Router "background location" modal pattern (the same one used by
 * React Router's own gallery-photo-modal examples). `/forms/:formId/render`
 * keeps its route/URL exactly as-is — deep-linkable, shareable, refreshable —
 * but when reached via an in-app Link/navigate carrying
 * `state.backgroundLocation`, it renders as a modal OVER the background
 * page's route instead of replacing it:
 *
 *  - The main `<Routes>` below renders at `backgroundLocation` when present,
 *    so the page the user was "really" on keeps rendering underneath.
 *  - A second `<Routes>` renders ONLY when a backgroundLocation is present,
 *    at the real current location, containing just the modal-eligible route.
 *    This renders the modal ADDITIONALLY, without unmounting the page below.
 *  - A direct load / refresh / shared link has no `backgroundLocation` in
 *    history state, so `/forms/:formId/render` falls through to the main
 *    `<Routes>` tree and renders as an ordinary full page.
 */
function MhdAppRoutes() {
  const location = useLocation();
  const backgroundLocation = (location.state as { backgroundLocation?: Location } | null)
    ?.backgroundLocation;

  return (
    <>
      <Suspense fallback={<MhdRouteFallback />}>
        <Routes location={backgroundLocation || location}>
          {/* Public auth routes */}
          <Route path="/login" element={<MhdLoginPage />} />
          <Route path="/forgot-password" element={<MhdForgotPasswordPage />} />
          <Route path="/reset-password" element={<MhdResetPasswordPage />} />
          <Route path="/auth/callback" element={<MhdAuthCallbackPage />} />
          <Route element={<PublicLayout />}>
            <Route path="/sign/:token" element={<MhdPublicSigningPage />} />
            <Route path="/verify/:code" element={<MhdCertificateVerificationPage />} />
            {/* The public, UNAUTHENTICATED applicant apply page. It sits OUTSIDE the
              MhdProtectedRoute guard entirely — no session, no role guard — and
              reads its single-use invite token from the ?token= query string,
              mirroring the /sign/:token e-signature route. The token is the sole
              credential; both RPCs it calls are security-definer and token-gated.
              The voluntary EEO self-identification it collects is write-only. */}
            <Route path="/apply" element={<MhdApplyPage />} />
          </Route>

          {/* Protected app routes */}
          <Route element={<MhdProtectedRoute />}>
            {/* Outside MhdAppShell deliberately — a focused, chrome-free form,
              not a sidebar/nav page. MhdProtectedRoute redirects here for any
              authenticated login with no linked person (see that file's own
              gate) before it can reach anything below. */}
            <Route path="/complete-profile" element={<MhdCompleteProfilePage />} />
            <Route path="/enroll-mfa" element={<MhdEnrollMfaPage />} />
            <Route path="/mfa-challenge" element={<MhdMfaChallengePage />} />
            <Route element={<MhdAppShell />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              {/* Role enforcement lives once in mhdRouteAccess.ts and is applied
                here at the router level — MhdSidebar hiding a link is not
                access control, this guard is. */}
              <Route element={<MhdRoleGuardedRoute />}>
                <Route path="/dashboard" element={<MhdDashboardPage />} />
                <Route path="/account/security" element={<MhdAccountSecurityPage />} />
                <Route path="/tasks" element={<MhdTasksPage />} />
                <Route path="/tasks/new" element={<MhdTaskFormPage />} />
                <Route path="/tasks/:taskId/edit" element={<MhdTaskFormPage />} />
                <Route path="/tasks/:taskId" element={<MhdTaskDetailPage />} />
                {/* Inherit the /tasks 'ALL' rule via mhdCanAccessRoute's prefix match. */}
                <Route path="/tasks/:taskId/notes" element={<MhdTaskNotesPage />} />
                <Route path="/tasks/:taskId/activities" element={<MhdTaskActivitiesPage />} />
                <Route path="/tasks/:taskId/attachments" element={<MhdTaskAttachmentsPage />} />
                <Route path="/tasks/:taskId/reports" element={<MhdTaskReportsPage />} />
                <Route path="/tasks/:taskId/messages" element={<MhdTaskMessagesPage />} />
                <Route
                  path="/tasks/:taskId/subtasks/:subtaskId"
                  element={<MhdSubtaskDetailPage />}
                />
                <Route path="/tasks/dashboard-report" element={<MhdTaskDashboardReportPage />} />
                {/* Platform Admin / HR Partner only — see the dedicated
                  '/tasks/:taskId/audit' segment-pattern rule in
                  mhdRouteAccess.ts, which precedes the general '/tasks'
                  'ALL' rule above via array order. */}
                <Route path="/tasks/:taskId/audit" element={<MhdTaskAuditPage />} />
                <Route path="/activities" element={<MhdActivitiesPage />} />
                <Route path="/activities/:activityId" element={<MhdActivityDetailPage />} />
                <Route
                  path="/activities/:activityId/messages"
                  element={<MhdActivityMessagesPage />}
                />
                <Route path="/calendar" element={<MhdCalendarPage />} />
                <Route path="/command-center" element={<MhdCommandCenterPage />} />
                <Route path="/reports" element={<MhdDocumentsPage />} />
                <Route path="/forms" element={<MhdFormsPage />} />
                {/* Forms Studio/Library split (2026-08-18). '/forms/studio'
                    aliases the existing Studio list; '/forms' keeps working
                    unchanged for any existing deep link. */}
                <Route path="/forms/studio" element={<MhdFormsPage />} />
                <Route path="/forms/library" element={<MhdFormLibraryPage />} />
                <Route path="/forms/new" element={<MhdFormBuilderPage />} />
                <Route path="/forms/:formId/render" element={<MhdFormRendererPage />} />
                <Route path="/forms/:formId/submissions" element={<MhdFormSubmissionsPage />} />
                <Route path="/forms/:formId/edit" element={<MhdFormBuilderPage />} />
                <Route path="/forms/:formId" element={<MhdFormDetailPage />} />
                <Route path="/property" element={<MhdPropertyPage />} />
                <Route path="/property/:itemId" element={<MhdPropertyDetailPage />} />
                <Route path="/esignature" element={<MhdEsignaturePage />} />
                <Route path="/esignature/:requestId" element={<MhdEsignatureDetailPage />} />
                <Route path="/communications" element={<MhdCommunicationsPage />} />
                <Route path="/communications/announcements" element={<MhdAnnouncementsPage />} />
                <Route path="/communications/announcements/new" element={<MhdAnnouncementFormPage />} />
                <Route path="/communications/announcements/:announcementId/edit" element={<MhdAnnouncementFormPage />} />
                <Route path="/communications/announcements/:announcementId" element={<MhdAnnouncementDetailPage />} />
                <Route path="/communications/messaging" element={<MhdMessagingPage />} />
                <Route path="/communications/inbox" element={<MhdCorrespondenceInboxPage />} />
                <Route
                  path="/communications/routing"
                  element={<MhdCorrespondenceAliasSettingsPage />}
                />
                <Route path="/communications/system-alerts" element={<MhdSystemAlertsPage />} />
                <Route path="/automations" element={<MhdAutomationsPage />} />
                <Route path="/wizards" element={<MhdWizardsPage />} />
                {/* Left-nav category landing pages. Each page lists only the
                    modules the viewer's role can open, so the route itself
                    needs no separate access rule. */}
                <Route path="/categories/:categorySlug" element={<MhdCategoryLandingPage />} />
                {/* Both inherit the /automations rule via mhdCanAccessRoute's
                  prefix match. Arming inside the rule page is gated separately
                  on mhdCanArmAutomations (Platform Admin only). */}
                <Route
                  path="/automations/rules/:ruleId"
                  element={<MhdAutomationRuleDetailPage />}
                />
                <Route path="/automations/runs/:runId" element={<MhdAutomationRunDetailPage />} />
                {/* Platform Admin only (mhdRouteAccess) — impersonation ("View
                  As"), user/company management hub, compliance gate status,
                  and privileged activity log. */}
                <Route path="/admin" element={<MhdAdminSettingsPage />} />
                {/* Platform Admin only (mhdRouteAccess) — QA test-data tools,
                  a shared-component preview, and a raw RPC console. */}
                <Route path="/lab" element={<MhdLabPage />} />
                <Route path="/employees" element={<MhdEmployeeFilesPage />} />
                <Route
                  path="/employees/:personId/files/new"
                  element={<MhdEmployeeFileNewRecordPage />}
                />
                <Route path="/employees/requirements" element={<MhdEmployeeFileRequirementsPage />} />
                <Route path="/employees/:personId" element={<MhdEmployeeFileCabinetPage />} />
                <Route path="/people" element={<MhdPeoplePage />} />
                <Route path="/people/org-chart" element={<MhdOrgChartPage />} />
                <Route path="/people/new" element={<MhdPersonFormPage />} />
                <Route path="/people/:personId/edit" element={<MhdPersonFormPage />} />
                <Route path="/people/:personId" element={<MhdPersonDetailPage />} />
                <Route path="/users" element={<MhdUsersPage />} />
                <Route path="/users/new" element={<MhdUserInvitePage />} />
                <Route path="/users/:userId/edit" element={<MhdUserFormPage />} />
                <Route path="/users/:userId" element={<MhdUserDetailPage />} />
                <Route path="/companies" element={<MhdCompaniesPage />} />
                <Route path="/companies/new" element={<MhdCompanyFormPage />} />
                <Route path="/companies/:companyId/edit" element={<MhdCompanyFormPage />} />
                <Route path="/companies/:companyId" element={<MhdCompanyDetailPage />} />
                <Route path="/approvals" element={<MhdApprovalsPage />} />
                <Route path="/approvals/:approvalId" element={<MhdApprovalDetailPage />} />
                {/* Timeline is the second record tab (MhdApprovalRecordTabs) —
                  the comment conversation, split out of the single-page
                  detail view. It inherits the /approvals access rule via the
                  guard's prefix match. */}
                <Route
                  path="/approvals/:approvalId/timeline"
                  element={<MhdApprovalDetailPage tab="timeline" />}
                />
                <Route path="/performance" element={<MhdPerformancePage />} />
                {/* v2 (PRF2) surfaces. /performance/invitations is the rater-facing
                  route — it never loads the review, only the caller's own
                  invitations. /templates and /settings are privileged config;
                  their narrower access rules precede /performance in
                  mhdRouteAccess. Static paths, so the router matches them ahead of
                  /performance/reviews/:reviewId regardless of declaration order. */}
                <Route path="/performance/invitations" element={<MhdFeedbackInvitationsPage />} />
                <Route path="/performance/templates" element={<MhdReviewTemplatesPage />} />
                <Route path="/performance/settings" element={<MhdFeedbackSettingsPage />} />
                <Route path="/performance/reviews/:reviewId" element={<MhdReviewDetailPage />} />
                <Route
                  path="/performance/coaching/:planId"
                  element={<MhdCoachingPlanDetailPage />}
                />
                {/* Onboarding. /onboarding/:personId inherits the /onboarding
                  rule via the guard's prefix match. The same checklist card is
                  still embedded in /people/:personId; these routes give the
                  module its own reachable surface. */}
                <Route path="/onboarding" element={<MhdOnboardingIndexPage />} />
                <Route path="/onboarding/:personId" element={<MhdOnboardingPersonPage />} />
                <Route path="/offboarding" element={<MhdOffboardingPage />} />
                <Route path="/offboarding/:caseId" element={<MhdOffboardingCaseDetailPage />} />
                {/* Conduct. Admin-only (see mhdRouteAccess); /conduct/:caseId
                  inherits the /conduct rule via the guard's prefix match. There
                  is no subject-facing Conduct route — the subject reaches their
                  issued document only through the /sign/:token signing link. */}
                <Route path="/conduct" element={<MhdConductPage />} />
                <Route path="/conduct/:caseId" element={<MhdConductCaseDetailPage />} />
                <Route path="/schedule" element={<MhdSchedulePage />} />
                {/* Pattern management is privileged-only; its rule precedes /schedule
                  in mhdRouteAccess so the guard does not let it inherit the broader
                  /schedule rule. */}
                <Route path="/schedule/templates" element={<MhdScheduleTemplatesPage />} />
                <Route
                  path="/schedule/templates/new"
                  element={<MhdScheduleTemplatePage mode="create" />}
                />
                <Route
                  path="/schedule/templates/:templateId"
                  element={<MhdScheduleTemplatePage mode="view" />}
                />
                <Route
                  path="/schedule/templates/:templateId/edit"
                  element={<MhdScheduleTemplatePage mode="edit" />}
                />
                {/* Readable by everyone who can open /attendance; the page renders
                  read-only for anyone who cannot publish a version. */}
                <Route path="/attendance/policy" element={<MhdAttendancePolicyPage />} />
                <Route path="/attendance" element={<MhdAttendancePage />} />
                {/* Job Descriptions. /jobs/competencies is a static child and is
                  ranked ahead of /jobs/:jobId by the router, so "competencies" is
                  never captured as a jobId. /my-job is a SEPARATE employee route,
                  never a filtered /jobs — see mhdRouteAccess. */}
                <Route path="/jobs" element={<MhdJobsPage />} />
                <Route path="/compensation" element={<MhdCompensationClassificationWizard />} />
                <Route path="/contractor-classification" element={<MhdContractorClassificationWizard />} />
                <Route path="/jobs/competencies" element={<MhdCompetencyLibraryPage />} />
                <Route path="/jobs/disclaimers" element={<MhdJobDescriptionDisclaimersPage />} />
                <Route path="/jobs/new" element={<MhdJobDescriptionWizard />} />
                <Route path="/jobs/:jobId" element={<MhdJobDetailPage />} />
                <Route path="/my-job" element={<MhdMyJobPage />} />
                {/* Mileage & Reimbursement. /mileage is the tabbed Trips/Claims/
                  IRS rates/Company rate list surface; the page reads
                  useMhdAuth and renders the privileged company view or the
                  employee's own trips/claims. Viewer is excluded via
                  mhdRouteAccess. /mileage/claims/:claimId is a single claim's
                  own detail page (lines, totals, and workflow actions) and
                  inherits the /mileage access rule via the guard's prefix
                  match. */}
                <Route path="/mileage" element={<MhdMileagePage />} />
                <Route path="/mileage/claims/:claimId" element={<MhdMileageClaimDetailPage />} />
                {/* Leaves of Absence. /leaves/:caseId inherits the /leaves rule via
                  the guard's prefix match. Both pages read useMhdAuth themselves:
                  privileged roles administer the company board, a Client User sees
                  their OWN cases, Viewer is excluded via mhdRouteAccess. The
                  medical-certification note is masked server-side to all but
                  Platform Admin / HR Partner. */}
                <Route path="/leaves/policy-library" element={<MhdLeaveTypeLibraryPage />} />
                <Route path="/leaves/settings" element={<MhdLeavePolicySettingsPage />} />
                <Route path="/leaves/new/intake" element={<MhdLeaveIntakeWizard />} />
                <Route path="/leaves/:caseId/intake" element={<MhdLeaveIntakeWizard />} />
                <Route path="/leaves" element={<MhdLeavesPage />} />
                <Route path="/leaves/:caseId" element={<MhdLeaveCaseDetailPage />} />
                <Route path="/leaves/:caseId/messages" element={<MhdLeaveCaseMessagesPage />} />
                <Route path="/leaves/:caseId/correspondence" element={<MhdLeaveCaseCorrespondencePage />} />
                <Route
                  path="/accommodations/option-library"
                  element={<MhdAccommodationOptionCatalogPage />}
                />
                <Route path="/accommodations/new" element={<MhdAccommodationIntakeWizard />} />
                <Route path="/accommodations" element={<MhdAccommodationsPage />} />
                <Route path="/certificates" element={<MhdCertificatesPage />} />
                <Route path="/legal-search" element={<MhdLegalSearchPage />} />
                <Route path="/knowledge-center" element={<MhdKnowledgeCenterPage />} />
                <Route path="/knowledge-center/articles/:slug" element={<MhdKnowledgeCenterArticlePage />} />
                <Route path="/knowledge-center/functions" element={<MhdFunctionsReferencePage />} />
                <Route path="/knowledge-center/admin" element={<MhdKnowledgeCenterAdminEditorPage />} />
                <Route
                  path="/knowledge-center/company"
                  element={<MhdKnowledgeCenterCompanyGuidancePage />}
                />
                <Route
                  path="/knowledge-center/features"
                  element={<MhdKnowledgeCenterFeaturesPage />}
                />
                <Route path="/knowledge-center/:categoryKey" element={<MhdKnowledgeCenterPage />} />
                <Route path="/calculator" element={<MhdCalculatorPage />} />
                {/* Workplace Safety (MVP Module 03.31). /safety/:establishmentId/annual-summary
                  must precede the general '/safety' rule per the established
                  more-specific-path-before-general-path ordering convention. */}
                <Route
                  path="/safety/:establishmentId/annual-summary"
                  element={<MhdOshaAnnualSummaryPage />}
                />
                <Route path="/safety" element={<MhdSafetyModulePage />} />
                <Route
                  path="/accommodations/:caseId"
                  element={<MhdAccommodationCaseDetailPage />}
                />
                <Route
                  path="/accommodations/:caseId/messages"
                  element={<MhdAccommodationCaseMessagesPage />}
                />
                <Route
                  path="/accommodations/:caseId/correspondence"
                  element={<MhdAccommodationCaseCorrespondencePage />}
                />
                {/* Investigations — the strictest access model. The route admits
                  Platform Admin / HR Partner / Client Admin (see mhdRouteAccess);
                  /investigations/:caseId inherits that rule via the guard's
                  prefix match. Route access only lets these roles NAVIGATE — case
                  visibility is grant-based server-side, so an ungranted admin sees
                  an empty board and cannot open any case. Client User and Viewer
                  are excluded; there is deliberately NO subject-facing route. Both
                  pages read useMhdAuth/useParams themselves. */}
                <Route path="/investigations" element={<MhdInvestigationsPage />} />
                <Route
                  path="/investigations/:caseId"
                  element={<MhdInvestigationCaseDetailPage />}
                />
                {/* Grievances. Two SEPARATE routes, same one-route-per-audience
                  discipline as Training/My Training: /grievances is the HR review
                  board (Platform Admin / HR Partner, see mhdRouteAccess.ts and
                  mhd_grievance_list's server-side 42501 check); /my-grievances is
                  the filer's own filing + status surface. /my-grievances is listed
                  first and is a distinct prefix from /grievances (does not start
                  with "/grievances/"), so the first-match prefix scan never lets
                  the /grievances rule capture /my-grievances. */}
                <Route path="/my-grievances" element={<MhdMyGrievancesPage />} />
                <Route path="/grievances" element={<MhdGrievancesPage />} />
                <Route path="/grievances/:grievanceId" element={<MhdGrievanceDetailPage />} />
                {/* Audit Reports — company-wide counterpart to
                  /tasks/:taskId/audit. Platform Admin / HR Partner only, same
                  gate as the per-task timeline (see mhdRouteAccess.ts and
                  mhd_list_audit_events's server-side 42501 check). No
                  subject-facing route, same as Investigations/Conduct. */}
                <Route path="/audit-reports" element={<MhdAuditReportsPage />} />
                <Route path="/document-retention" element={<MhdDocumentRetentionSchedulesPage />} />
                {/* Training & Development. Two SEPARATE routes, never one filtered
                  surface: /training is the admin catalog + compliance board
                  (Platform Admin / HR Partner / Client Admin), /my-training is the
                  employee's own assignments and completions (Client User only).
                  Viewer is excluded from both (see mhdRouteAccess). Both pages read
                  useMhdAuth themselves. The status badge renders the server-derived
                  compliance_status; nothing recomputes expiry client-side. Global
                  courses are read-only to every tenant admin. */}
                <Route path="/training" element={<MhdTrainingPage />} />
                <Route path="/training/curricula" element={<MhdTrainingCurriculaPage />} />
                <Route path="/training/programs" element={<MhdTrainingProgramsPage />} />
                <Route path="/training/templates" element={<MhdTrainingTemplatesPage />} />
                <Route path="/training/leaderboard" element={<MhdTrainingLeaderboardPage />} />
                <Route path="/training/assessments" element={<MhdAssessmentAdminPage />} />
                <Route path="/training/ilt" element={<MhdIltSessionAdminPage />} />
                <Route path="/training/compliance" element={<MhdComplianceAdminPage />} />
                <Route path="/training/engagement" element={<MhdEngagementAdminPage />} />
                <Route path="/training/lifecycle" element={<MhdLifecycleAccessAdminPage />} />
                <Route path="/training/courses/:courseId" element={<MhdTrainingCourseDetailPage />} />
                <Route path="/my-training" element={<MhdMyTrainingRoutePage />} />
                <Route path="/my-training/course/:assignmentId" element={<MhdTrainingCourseShellPage />} />
                {/* Handbook Engine. Two SEPARATE routes, never one filtered surface:
                  /handbooks is the admin wizard + acknowledgment board (the
                  privileged handbook set), /handbooks/:handbookId is the
                  per-handbook wizard and inherits that rule via the guard's prefix
                  match. /my-handbooks is each person's own acknowledgment surface,
                  open to every internal role. Viewer is excluded from all three
                  (see mhdRouteAccess). Every clause body rendered here carries a visible
                  attorney-content-pending banner — this is a SHELL wave, content is
                  attorney-flagged placeholder. All pages read useMhdAuth themselves. */}
                <Route path="/handbooks" element={<MhdHandbooksPage />} />
                {/* Handbook Studio/Library split (2026-08-18). '/handbooks/studio'
                    aliases the existing admin wizard (per the implementer's
                    own recommendation — it's already the Studio surface,
                    gated to the same roles; building a duplicate would
                    violate the shared-architecture standard). */}
                <Route path="/handbooks/studio" element={<MhdHandbooksPage />} />
                <Route path="/handbooks/library" element={<MhdHandbookSectionLibraryPage />} />
                {/* Must precede :handbookId, which would otherwise capture "new". */}
                <Route path="/handbooks/new" element={<MhdHandbookNewPage />} />
                <Route path="/handbooks/:handbookId" element={<MhdHandbookDetailPage />} />
                {/* Acknowledgments is the second record tab
                  (MhdHandbookRecordTabs) — the ack board split out of the
                  single-page wizard view. It inherits the /handbooks access
                  rule via the guard's prefix match. */}
                <Route
                  path="/handbooks/:handbookId/acknowledgments"
                  element={<MhdHandbookDetailPage tab="acknowledgments" />}
                />
                <Route path="/my-handbooks" element={<MhdMyHandbooksRoutePage />} />
                <Route path="/checklists" element={<MhdChecklistLibraryPage />} />
                <Route path="/checklists/:instanceId" element={<MhdChecklistInstanceDetailPage />} />
                <Route path="/my-checklists" element={<MhdMyChecklistsPage />} />
                <Route path="/policies" element={<MhdPolicyLibraryPage />} />
                <Route path="/my-policies" element={<MhdMyPoliciesPage />} />
                <Route path="/memorandums" element={<MhdMemorandumsPage />} />
                <Route path="/my-memorandums" element={<MhdMyMemorandumsPage />} />
                {/* Recruiting / ATS. Static child routes (/recruiting/eeo,
                  /recruiting/questions, /recruiting/interviews/:id) are ranked
                  ahead of the parameterised ones by the router. Access is enforced
                  in mhdRouteAccess: /recruiting/eeo is Platform-Admin only,
                  /recruiting/interviews/:id admits any authenticated non-Viewer
                  (server RLS scopes the worksheet), and /recruiting + the
                  requisition/application detail routes are Platform Admin / HR
                  Partner / Client Admin. The public /apply page is a SEPARATE
                  route in the public block above, outside this guard entirely. All
                  route-entry pages read useMhdAuth themselves. NO EEO renders on
                  any recruiter/HM/interviewer surface.

                  Each of the requisition and application record pages is now
                  split into its own routed tabs (MhdRequisitionRecordTabs /
                  MhdApplicationRecordTabs), mirroring MhdTaskRecordTabs:
                  requisition Detail/Pipeline/Interview Guide and application
                  Detail/Interviews/Evaluation/Offer. Every sub-route inherits
                  the parent's access rule via the guard's prefix match. */}
                <Route path="/recruiting" element={<MhdRecruitingRoutePage />} />
                <Route path="/recruiting/eeo" element={<MhdEeoReportRoutePage />} />
                <Route path="/recruiting/questions" element={<MhdQuestionBankRoutePage />} />
                <Route
                  path="/recruiting/interviews/:interviewId"
                  element={<MhdInterviewWorksheetRoutePage />}
                />
                <Route
                  path="/recruiting/requisitions/:reqId"
                  element={<MhdRequisitionDetailRoutePage />}
                />
                <Route
                  path="/recruiting/requisitions/:reqId/pipeline"
                  element={<MhdRequisitionPipelineRoutePage />}
                />
                <Route
                  path="/recruiting/requisitions/:reqId/interview-guide"
                  element={<MhdRequisitionInterviewGuideRoutePage />}
                />
                <Route
                  path="/recruiting/applications/:appId"
                  element={<MhdApplicationDetailRoutePage />}
                />
                <Route
                  path="/recruiting/applications/:appId/correspondence"
                  element={<MhdApplicationCorrespondencePage />}
                />
                <Route
                  path="/recruiting/applications/:appId/interviews"
                  element={<MhdApplicationInterviewsRoutePage />}
                />
                <Route
                  path="/recruiting/applications/:appId/evaluation"
                  element={<MhdApplicationEvaluationRoutePage />}
                />
                <Route
                  path="/recruiting/applications/:appId/offer"
                  element={<MhdApplicationOfferRoutePage />}
                />
              </Route>
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="/404" element={<MhdNotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>

      {backgroundLocation ? (
        <Suspense fallback={<MhdRouteFallback />}>
          <Routes>
            {/* Same guard nesting as the canonical route above (MhdProtectedRoute
              then MhdRoleGuardedRoute) — this second <Routes> tree is a
              separate route match, so the auth/role check has to be applied
              here explicitly rather than inherited. Deliberately excludes
              MhdAppShell: the background page (rendered by the <Routes>
              above, already inside its own MhdAppShell) supplies the
              sidebar/top bar chrome, and the modal is only ever an overlay
              on top of it. */}
            <Route element={<MhdProtectedRoute />}>
              <Route element={<MhdRoleGuardedRoute />}>
                <Route path="/forms/:formId/render" element={<MhdFormModalRoute />} />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      ) : null}
    </>
  );
}
