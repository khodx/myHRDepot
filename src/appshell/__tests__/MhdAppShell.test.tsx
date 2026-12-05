import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MhdAppShell } from '../MhdAppShell';

const mockRoles = vi.hoisted(() => ({ current: ['Employee'] as string[] }));

vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({
    roles: mockRoles.current,
    profile: {
      displayName: 'Isabel Fontaine',
      email: 'isabel@example.com',
      realIsAdmin: false,
      realRoleNames: mockRoles.current,
      impersonation: { isImpersonating: false, role: null, companyName: null },
    },
    signOut: vi.fn(),
  }),
}));

function Location() {
  return <span data-testid="location">{useLocation().pathname}</span>;
}

describe('MhdAppShell', () => {
  beforeEach(() => {
    localStorage.clear();
    mockRoles.current = ['Employee'];
  });

  it('renders groups available to the current role', () => {
    render(
      <MemoryRouter initialEntries={['/people']}>
        <Routes>
          <Route element={<MhdAppShell />}>
            <Route path="*" element={<Location />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('People & Company')).toBeInTheDocument();
    expect(screen.getByText('Work')).toBeInTheDocument();
    expect(screen.queryByText('Security')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ask' })).toBeInTheDocument();
  });

  it('marks the active item and navigates when an item is clicked', () => {
    mockRoles.current = ['Platform Admin'];
    const { container } = render(
      <MemoryRouter initialEntries={['/people']}>
        <Routes>
          <Route element={<MhdAppShell />}>
            <Route path="*" element={<Location />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    const menu = within(container.querySelector('.tree') as HTMLElement);
    expect(menu.getByRole('button', { name: 'People' })).toHaveClass('on');
    fireEvent.click(menu.getByRole('button', { name: /^Work/ }));
    fireEvent.click(menu.getByRole('button', { name: 'Activities' }));
    expect(screen.getByTestId('location')).toHaveTextContent('/activities');
  });

  it('opens the Apps button as a modal of module tiles instead of navigating', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/people']}>
        <Routes>
          <Route element={<MhdAppShell />}>
            <Route path="*" element={<Location />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.click(
      within(container.querySelector('.tree') as HTMLElement).getByTitle('Open all apps'),
    );
    const dialog = screen.getByRole('dialog', { name: 'All apps' });
    expect(screen.getByTestId('location')).toHaveTextContent('/people');
    fireEvent.click(within(dialog).getByRole('button', { name: /Tasks/ }));
    expect(screen.queryByRole('dialog', { name: 'All apps' })).not.toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/tasks');
  });
});
