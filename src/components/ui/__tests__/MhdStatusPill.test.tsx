import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MhdStatusPill } from '../MhdStatusPill';

const tones: Array<'done' | 'open' | 'act'> = ['done', 'open', 'act'];

describe('MhdStatusPill', () => {
  it.each(tones)('renders the %s tone', (tone) => {
    const { container } = render(<MhdStatusPill tone={tone}>Status</MhdStatusPill>);
    expect(container.firstElementChild).toHaveClass('pill', tone);
  });
});
