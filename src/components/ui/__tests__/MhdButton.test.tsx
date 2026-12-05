import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MhdButton } from '../MhdButton';

const variants: Array<['default' | 'primary' | 'ghost', string]> = [
  ['default', 'btn'],
  ['primary', 'btn p'],
  ['ghost', 'btn ghost'],
];

describe('MhdButton', () => {
  it.each(variants)('renders the %s variant', (variant, className) => {
    render(<MhdButton variant={variant}>Button</MhdButton>);
    expect(screen.getByRole('button')).toHaveClass(...className.split(' '));
  });

  it('defaults to button type', () => {
    render(<MhdButton>Button</MhdButton>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
});
