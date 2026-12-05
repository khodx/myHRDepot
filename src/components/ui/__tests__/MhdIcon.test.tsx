import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MhdIcon, type MhdIconName } from '../MhdIcon';

const names: MhdIconName[] = ['apps', 'company', 'people', 'activities', 'tasks', 'users'];

describe('MhdIcon', () => {
  it.each(names)('renders %s as an svg', (name) => {
    const { container } = render(<MhdIcon name={name} />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
