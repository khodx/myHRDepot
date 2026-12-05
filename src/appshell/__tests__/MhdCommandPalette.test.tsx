import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { MhdCommandPalette } from '../MhdCommandPalette';

vi.mock('@/features/authentication/Hook', () => ({
  useMhdAuth: () => ({ roles: ['Platform Admin'] }),
}));

function Location() {
  return <span data-testid="location">{useLocation().pathname}</span>;
}

function TestPalette() {
  return (
    <>
      <MhdCommandPalette open onClose={vi.fn()} />
      <Location />
    </>
  );
}

describe('MhdCommandPalette', () => {
  it('filters modules and navigates with Enter', () => {
    render(
      <MemoryRouter initialEntries={['/people']}>
        <Routes>
          <Route path="*" element={<TestPalette />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'cal' } });
    expect(screen.getByRole('button', { name: /^Calendar/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Activities/ })).not.toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Enter' });
    expect(screen.getByTestId('location')).toHaveTextContent('/calendar');
  });

  it('closes with Escape', () => {
    const onClose = vi.fn();
    render(
      <MemoryRouter>
        <MhdCommandPalette open onClose={onClose} />
      </MemoryRouter>,
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });
});
