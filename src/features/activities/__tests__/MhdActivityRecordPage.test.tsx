import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdActivityRecordPage } from '../components/MhdActivityRecordPage';
import { useMhdActivity, useMhdActivityActions } from '../Hook';
import { useMhdAuth } from '@/features/authentication/Hook';

vi.mock('../Hook', () => ({ useMhdActivity: vi.fn(), useMhdActivityActions: vi.fn() }));
vi.mock('@/features/authentication/Hook', () => ({ useMhdAuth: vi.fn() }));

const activity = {
  id: 'activity-1',
  referenceId: 'ACTV-1',
  companyId: 'company-1',
  companyName: 'Acme',
  personId: 'person-1',
  personDisplayName: 'Ada Lovelace',
  parentTaskId: null,
  activityType: 'MEETING',
  title: 'Quarterly review',
  descriptionPlainText: 'Plain description',
  descriptionRichText: null,
  status: 'COMPLETED',
  scheduledAt: null,
  occurredAt: '2026-01-02T00:00:00.000Z',
  durationMinutes: 30,
  location: 'Room 1',
  outcomeSummary: 'Complete',
  followUpTaskId: null,
  linkLabel: null,
  linkUrl: null,
  isConfidential: false,
  createdAt: '2026-01-01T00:00:00.000Z',
  createdBy: 'user-1',
  updatedAt: '2026-01-01T00:00:00.000Z',
  updatedBy: 'user-1',
  participantDisplayNames: [],
  subActivityTotalCount: 0,
  subActivityDoneCount: 0,
  noteCount: 0,
  attachmentCount: 0,
};

const mockedUseMhdActivity = vi.mocked(useMhdActivity);
const mockedUseMhdActivityActions = vi.mocked(useMhdActivityActions);
const mockedUseMhdAuth = vi.mocked(useMhdAuth);

function renderPage(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <MhdActivityRecordPage />
    </MemoryRouter>,
  );
}

describe('MhdActivityRecordPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseMhdAuth.mockReturnValue({ roles: ['Viewer'] } as never);
    mockedUseMhdActivity.mockReturnValue({
      data: activity,
      isLoading: false,
      error: null,
    } as never);
    mockedUseMhdActivityActions.mockReturnValue({
      createActivity: { mutateAsync: vi.fn() },
      updateActivity: { mutateAsync: vi.fn() },
      deleteActivity: { mutateAsync: vi.fn() },
    } as never);
  });

  it('renders overview fields and description', () => {
    renderPage('/activities/activity-1');
    expect(screen.getByRole('heading', { name: 'Quarterly review' })).toBeInTheDocument();
    expect(screen.getByText('Plain description')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  });

  it('omits the delete action when the role cannot mutate', () => {
    renderPage('/activities/activity-1');
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  });

  it('renders only a delete action for a mutating role (edit is not built)', () => {
    mockedUseMhdAuth.mockReturnValue({ roles: ['Employee'] } as never);
    renderPage('/activities/activity-1');
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
  });
});
