import { render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { useMhdStableControlWidths } from '../useMhdStableControlWidths';

function Harness({ label = 'Short' }: { label?: string }) {
  useMhdStableControlWidths();
  return (
    <div id="app">
      <div className="vrow">
        <button type="button">{label}</button>
      </div>
    </div>
  );
}

const originalOffsetWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');

describe('useMhdStableControlWidths', () => {
  afterEach(() => {
    if (originalOffsetWidth) {
      Object.defineProperty(HTMLElement.prototype, 'offsetWidth', originalOffsetWidth);
    }
  });

  it('keeps the larger selected width and remeasures changed text', async () => {
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
      configurable: true,
      get() {
        const textWidth = (this.textContent ?? '').length > 5 ? 140 : 50;
        return this.style.fontWeight === '700' ? textWidth : textWidth - 20;
      },
    });

    const { rerender } = render(<Harness />);
    const button = document.querySelector('.vrow button') as HTMLButtonElement;
    await waitFor(() => expect(button.style.minWidth).toBe('50px'));

    rerender(<Harness label="A longer label" />);

    await waitFor(() => expect(button.style.minWidth).toBe('140px'));
  });
});
