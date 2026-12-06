import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  mhdReadAutomationCompany,
  mhdSubscribeAutomationCompany,
  mhdWriteAutomationCompany,
} from '../mhdAutomationCompanyStore';

describe('automation company selection', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('remembers the choice per signed-in user', () => {
    mhdWriteAutomationCompany('user-a', 'company-1');
    expect(mhdReadAutomationCompany('user-a')).toBe('company-1');
    expect(mhdReadAutomationCompany('user-b')).toBeNull();
  });

  it('ignores reads and writes when nobody is signed in', () => {
    mhdWriteAutomationCompany(null, 'company-1');
    expect(mhdReadAutomationCompany(null)).toBeNull();
    expect(window.sessionStorage.length).toBe(0);
  });

  it('tells subscribers when the choice changes and stops after unsubscribe', () => {
    const listener = vi.fn();
    const unsubscribe = mhdSubscribeAutomationCompany(listener);
    mhdWriteAutomationCompany('user-a', 'company-2');
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    mhdWriteAutomationCompany('user-a', 'company-3');
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
