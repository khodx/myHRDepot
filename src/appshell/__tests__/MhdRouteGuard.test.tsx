import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { MhdRouteGuard } from '../MhdRouteGuard';

vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({ roles: ['Employee'] }),
}));

function Location() {
  return <span data-testid="location">{useLocation().pathname}</span>;
}

describe('MhdRouteGuard', () => {
  it('redirects a forbidden path to the launcher', () => {
    render(
      <MemoryRouter initialEntries={['/users']}>
        <Routes>
          <Route element={<MhdRouteGuard />}>
            <Route path="*" element={<span>forbidden content</span>} />
          </Route>
          <Route path="/" element={<Location />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByTestId('location')).toHaveTextContent('/');
    expect(screen.queryByText('forbidden content')).not.toBeInTheDocument();
  });
});
