import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdTaskRecordPage } from '../components/MhdTaskRecordPage';
import { useMhdDeleteTask, useMhdTask } from '../Hook';

vi.mock('../Hook', () => ({ useMhdTask: vi.fn(), useMhdDeleteTask: vi.fn() }));
const authState = vi.hoisted(() => ({ authUserId: 'user-1' as string | null }));
vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({ authUserId: authState.authUserId }),
}));

const task = {
  id: 'task-1',
  referenceId: 'TASK-1',
  companyId: 'company-1',
  companyName: 'Acme',
  title: 'Prepare report',
  descriptionPlainText: 'Description',
  detailedInstructionsPlainText: null,
  statusId: 'status-1',
  statusName: 'Open',
  priorityId: null,
  priorityName: null,
  assignedDate: '2026-01-01',
  startDate: null,
  dueDate: null,
  completedDate: null,
  manualProgressPercent: 25,
  assignedUserIds: [],
  assignedDisplayNames: [],
  calculatedProgressPercent: null,
};

const mockedUseMhdTask = vi.mocked(useMhdTask);
const mockedUseMhdDeleteTask = vi.mocked(useMhdDeleteTask);
const mutateAsync = vi.fn();

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/tasks/task-1']}>
      <Routes>
        <Route path="/tasks/:taskId" element={<MhdTaskRecordPage />} />
        <Route path="/tasks" element={<div>Task list</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('MhdTaskRecordPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authState.authUserId = 'user-1';
    mutateAsync.mockResolvedValue(undefined);
    mockedUseMhdTask.mockReturnValue({ data: task, isLoading: false, error: null } as never);
    mockedUseMhdDeleteTask.mockReturnValue({ mutateAsync } as never);
  });

  it('renders the task overview and description with Delete only', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Prepare report' })).toBeInTheDocument();
    expect(screen.getByText('TASK-1')).toBeInTheDocument();
    expect(screen.getByText('Description', { selector: 'p' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
  });

  it('deletes as the signed-in user and returns to the list', async () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    const dialog = screen.getByRole('alertdialog');
    fireEvent.click(dialog.querySelector('.dok') as HTMLElement);
    await waitFor(() =>
      expect(mutateAsync).toHaveBeenCalledWith({ taskId: 'task-1', actorUserId: 'user-1' }),
    );
    await waitFor(() => expect(screen.getByText('Task list')).toBeInTheDocument());
  });

  it('omits Delete without an authenticated user', () => {
    authState.authUserId = null;
    renderPage();
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  });
});
