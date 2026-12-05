import { describe, expect, it } from 'vitest';

import { mhdMatchAsk } from '../mhdAskMatcher';

describe('mhdMatchAsk', () => {
  it('opens a visible module by label or keyword', () => {
    expect(mhdMatchAsk('Where are my tasks?', ['Employee'])).toEqual({
      reply: 'Opening Tasks.',
      path: '/tasks',
    });
  });

  it('does not match modules outside the visible role navigation', () => {
    expect(mhdMatchAsk('Open users', ['Employee'])).toEqual({
      reply: 'I can open: People, Activities, Tasks. Try asking for one of them.',
      path: null,
    });
  });
});
