import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdTasksPage } from '../components/MhdTasksPage';

const navigate = vi.fn();
const useMhdTasks = vi.fn();

vi.mock('react-router-dom', () => ({ useNavigate: () => navigate }));
vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({ authUserId: 'user-1' }),
}));
vi.mock('../Hook', () => ({ useMhdTasks: (context: unknown) => useMhdTasks(context) }));

const task = {
  id: 'task-1',
  title: 'Prepare report',
  priorityName: 'High',
  companyName: 'Acme',
  statusName: 'Open',
  dueDate: '2999-01-02',
  assignedDate: '2999-01-01',
  completedDate: null,
  assignedDisplayNames: [],
};

describe('MhdTasksPage', () => {
  beforeEach(() => {
    navigate.mockReset();
    useMhdTasks.mockReturnValue({ tasks: [task], isLoading: false, errorMessage: null });
  });

  it('renders rows from the mocked task hook', () => {
    render(<MhdTasksPage />);
    expect(screen.getByText('Prepare report')).toBeInTheDocument();
    expect(useMhdTasks).toHaveBeenCalledWith({ actorUserId: 'user-1' });
  });

  it('opens the task record from a row', () => {
    render(<MhdTasksPage />);
    fireEvent.click(screen.getByText('Prepare report'));
    expect(navigate).toHaveBeenCalledWith('/tasks/task-1');
  });
});
