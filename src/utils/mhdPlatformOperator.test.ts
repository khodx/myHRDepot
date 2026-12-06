import { describe, expect, it } from 'vitest';

import { mhdIsPlatformOperator } from './mhdPlatformOperator';

const operator = {
  email: 'tech@simply-hr.org',
  companyName: 'SimplyHR',
  companyIsPlatformOrg: true,
  isAdmin: true,
};

describe('mhdIsPlatformOperator', () => {
  it('is true for a Platform Admin of the operating company on its email domain', () => {
    expect(mhdIsPlatformOperator(operator)).toBe(true);
    expect(mhdIsPlatformOperator({ ...operator, email: 'Ops@Simply-HR.org' })).toBe(true);
  });

  it('is false when any one condition is missing', () => {
    expect(mhdIsPlatformOperator(null)).toBe(false);
    expect(mhdIsPlatformOperator({ ...operator, isAdmin: false })).toBe(false);
    expect(mhdIsPlatformOperator({ ...operator, companyIsPlatformOrg: false })).toBe(false);
    expect(mhdIsPlatformOperator({ ...operator, companyName: 'Northstar Payroll Services' })).toBe(
      false,
    );
    expect(mhdIsPlatformOperator({ ...operator, email: 'admin@northstar.example.com' })).toBe(
      false,
    );
    expect(mhdIsPlatformOperator({ ...operator, email: 'x@evil-simply-hr.org.example.com' })).toBe(
      false,
    );
  });
});
