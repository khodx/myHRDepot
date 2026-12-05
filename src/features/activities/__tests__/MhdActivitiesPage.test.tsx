import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MhdActivity } from '../Types';

const navigate = vi.fn();
const useMhdActivities = vi.fn();

vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
vi.mock('@/features/authentication/Hook', () => ({ useMhdAuth: () => ({ roles: ['Employee'] }) }));
vi.mock('../Hook', () => ({
  useMhdActivities: (filters: unknown) => useMhdActivities(filters),
}));

import { MhdActivitiesPage } from '../components/MhdActivitiesPage';

const activity = {
  id: 'activity-1',
  referenceId: 'ACTV-1',
  companyId: 'company-1',
  companyName: 'Acme',
  personId: null,
  personDisplayName: null,
  parentTaskId: null,
  activityType: 'MEETING',
  title: 'Quarterly review',
  descriptionPlainText: null,
  descriptionRichText: null,
  status: 'PLANNED',
  scheduledAt: null,
  occurredAt: null,
  durationMinutes: null,
  location: null,
  outcomeSummary: null,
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
} as MhdActivity;

describe('MhdActivitiesPage', () => {
  beforeEach(() => {
    navigate.mockReset();
    useMhdActivities.mockReturnValue({ data: [activity], isLoading: false, error: null });
  });

  it('renders the mocked activity row and filter shape', () => {
    render(<MhdActivitiesPage />);
    expect(screen.getByText('Quarterly review')).toBeInTheDocument();
    expect(useMhdActivities).toHaveBeenCalledWith({
      companyId: 'ALL',
      personId: 'ALL',
      taskId: 'ALL',
      activityType: 'ALL',
      status: 'ALL',
      searchTerm: '',
      from: '',
      to: '',
    });
  });

  it('navigates when the row name is opened', () => {
    render(<MhdActivitiesPage />);
    fireEvent.click(screen.getByText('Quarterly review'));
    expect(navigate).toHaveBeenCalledWith('/activities/activity-1');
  });
});
