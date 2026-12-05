import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { MhdRecordPage } from '../MhdRecordPage';
import type { MhdRecordView } from '../mhdListTypes';

const record: MhdRecordView = {
  id: 'record-1',
  title: 'Priya Raman',
  subtitle: 'Billing Analyst',
  statusLabel: 'Active',
  stage: 'done',
  overview: [{ label: 'Owner', value: 'Laura Vance' }],
  nextStep: 'No action needed.',
};

const fields = [
  { key: 'name', label: 'Name', value: 'Priya Raman', type: 'text' as const },
  {
    key: 'stage',
    label: 'Stage',
    value: 'done',
    type: 'select' as const,
    options: [
      { value: 'done', label: 'Done' },
      { value: 'open', label: 'Open' },
    ],
  },
];

function renderPage(overrides: Partial<ComponentProps<typeof MhdRecordPage>> = {}) {
  return render(
    <MemoryRouter>
      <MhdRecordPage
        moduleLabel="People"
        listPath="/people"
        record={record}
        isLoading={false}
        errorMessage={null}
        mode="view"
        tabs={[
          { key: 'overview', label: 'Overview', content: <div>Overview content</div> },
          { key: 'activity', label: 'Activity', content: <div>Activity content</div> },
        ]}
        fields={fields}
        onSave={vi.fn().mockResolvedValue(undefined)}
        onDelete={vi.fn().mockResolvedValue(undefined)}
        onEdit={vi.fn()}
        onCancel={vi.fn()}
        canEdit
        canDelete
        {...overrides}
      />
    </MemoryRouter>,
  );
}

describe('MhdRecordPage', () => {
  it('renders the record view and switches tabs', () => {
    renderPage();

    expect(screen.getByRole('heading', { name: 'Priya Raman' })).toBeInTheDocument();
    expect(screen.getByText('Overview content')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Activity' }));

    expect(screen.getByText('Activity content')).toBeInTheDocument();
    expect(screen.queryByText('Overview content')).not.toBeInTheDocument();
  });

  it('submits edit form values', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    renderPage({ mode: 'edit', onSave });

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Priya Updated' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    await waitFor(() =>
      expect(onSave).toHaveBeenCalledWith({ name: 'Priya Updated', stage: 'done' }),
    );
  });

  it('opens the delete confirmation and supports cancel', () => {
    renderPage();

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('hides actions when permissions are absent', () => {
    renderPage({ canEdit: false, canDelete: false });

    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument();
  });
});
