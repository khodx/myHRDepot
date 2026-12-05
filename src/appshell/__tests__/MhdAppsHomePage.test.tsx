import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { mhdVisibleNavGroups } from '../mhdNav';
import { MhdAppsHomePage } from '../MhdAppsHomePage';

vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({
    roles: ['Employee'],
    profile: { firstName: 'Isabel', displayName: 'Isabel Fontaine' },
  }),
}));

describe('MhdAppsHomePage', () => {
  it('renders a tile for each visible module', () => {
    render(<MhdAppsHomePage />, { wrapper: MemoryRouter });

    for (const item of mhdVisibleNavGroups(['Employee']).flatMap((group) => group.items)) {
      expect(screen.getByRole('button', { name: item.label })).toBeInTheDocument();
    }
  });

  it('does not render the attention summary when no nav item has a count', () => {
    render(<MhdAppsHomePage />, { wrapper: MemoryRouter });

    expect(screen.queryByText(/items need your attention/)).not.toBeInTheDocument();
  });
});
