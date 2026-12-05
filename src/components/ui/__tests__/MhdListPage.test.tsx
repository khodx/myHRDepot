import { fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { MhdListPage } from '../MhdListPage';
import type { MhdListRow } from '../mhdListTypes';

const rows: MhdListRow[] = [
  {
    id: '1',
    name: 'Zoe',
    detail: 'Recruiter',
    statusLabel: 'Needs review',
    stage: 'act',
    date: '11/03/2026',
    owner: 'Alex',
  },
  {
    id: '2',
    name: 'Ana',
    detail: 'Analyst',
    statusLabel: 'Open',
    stage: 'open',
    date: '10/14/2026',
    owner: 'Bea',
  },
  {
    id: '3',
    name: 'Mia',
    detail: 'Manager',
    statusLabel: 'Complete',
    stage: 'done',
    date: '09/22/2026',
    owner: 'Alex',
  },
];

function renderPage(overrides: Partial<ComponentProps<typeof MhdListPage>> = {}) {
  return render(
    <MhdListPage
      title="People"
      rows={rows}
      isLoading={false}
      errorMessage={null}
      onOpenRow={vi.fn()}
      onNew={vi.fn()}
      hasNewAction
      {...overrides}
    />,
  );
}

describe('MhdListPage', () => {
  it('renders tab counts and filters by tab', () => {
    renderPage();

    expect(screen.getByRole('tab', { name: 'All3' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Needs attention1' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Done1' }));

    expect(screen.getByText('Mia')).toBeInTheDocument();
    expect(screen.queryByText('Zoe')).not.toBeInTheDocument();
  });

  it('toggles sorting from ascending to descending', () => {
    renderPage();
    const nameHeader = screen.getByRole('columnheader', { name: 'Name' });

    fireEvent.click(nameHeader);
    expect(screen.getAllByRole('cell', { name: 'Ana' })[0]).toBeInTheDocument();
    fireEvent.click(nameHeader);
    expect(screen.getAllByRole('cell', { name: 'Zoe' })[0]).toBeInTheDocument();
  });

  it('applies and clears filters', () => {
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Filters' }));
    fireEvent.change(screen.getByLabelText('Keyword'), { target: { value: 'Ana' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply Filters' }));

    expect(screen.getByText('Ana')).toBeInTheDocument();
    expect(screen.queryByText('Zoe')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Filters/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Clear All' }));

    expect(screen.getByText('Zoe')).toBeInTheDocument();
  });

  it('renders status-bar text and the empty state', () => {
    renderPage();
    expect(screen.getByText(/3 of 3 rows · 1 need attention · 1 done/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Filters' }));
    fireEvent.change(screen.getByLabelText('Keyword'), { target: { value: 'Missing' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply Filters' }));

    expect(screen.getByText('No records match.')).toBeInTheDocument();
  });

  it('opens a row from its name cell', () => {
    const onOpenRow = vi.fn();
    renderPage({ onOpenRow });

    fireEvent.click(screen.getByText('Zoe'));
    expect(onOpenRow).toHaveBeenCalledWith('1');
  });

  it('renders the supplied columns and sorts date columns by their sort value', () => {
    const cellRows: MhdListRow[] = [
      { ...rows[0], cells: { subject: 'Zed', due: '12/1/2026' }, sortCells: { due: '2026-12-01' } },
      { ...rows[1], cells: { subject: 'Amy', due: '2/1/2027' }, sortCells: { due: '2027-02-01' } },
    ];
    renderPage({
      rows: cellRows,
      columns: [
        { key: 'subject', label: 'Subject', link: true },
        { key: 'due', label: 'Due Date' },
        { key: 'status', label: 'Status', kind: 'status' },
      ],
    });

    expect(screen.getByRole('columnheader', { name: 'Due Date' })).toBeInTheDocument();
    expect(screen.queryByRole('columnheader', { name: 'Owner' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('columnheader', { name: 'Due Date' }));
    fireEvent.click(screen.getByRole('columnheader', { name: /Due Date/ }));
    const cells = screen
      .getAllByRole('row')
      .slice(1)
      .map((row) => row.textContent);
    expect(cells[0]).toContain('Amy');
  });
});
