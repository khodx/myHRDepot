import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { MhdAskPanel } from '../MhdAskPanel';

const mockRoles = vi.hoisted(() => ({ current: ['Employee'] as string[] }));

vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({
    roles: mockRoles.current,
    profile: { firstName: 'Isabel', displayName: 'Isabel Fontaine' },
  }),
}));

describe('MhdAskPanel', () => {
  it('shows the greeting and role-visible chips', () => {
    render(
      <MemoryRouter>
        <MhdAskPanel open onClose={vi.fn()} onNavigate={vi.fn()} />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(
        'Hi Isabel, I can open any module you have access to. Ask me where something is.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open People' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Open Users' })).not.toBeInTheDocument();
  });

  it('replies and navigates without closing after a module request', () => {
    const onNavigate = vi.fn();
    render(
      <MemoryRouter>
        <MhdAskPanel open onClose={vi.fn()} onNavigate={onNavigate} />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole('textbox', { name: 'Ask a question' }), {
      target: { value: 'Where are tasks?' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));

    expect(screen.getByText('Opening Tasks.')).toBeInTheDocument();
    expect(onNavigate).toHaveBeenCalledWith('/tasks');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});
