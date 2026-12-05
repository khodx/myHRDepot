import { describe, expect, it } from 'vitest';

import { mhdFormatDate } from '@/utils/mhdDateFormat';
import type { MhdPerson } from '../Types';
import {
  mhdEmploymentStage,
  mhdEmploymentStateLabel,
  mhdPersonToListRow,
} from '../mhdPeopleListRows';

const person: MhdPerson = {
  id: 'person-1',
  referenceId: 'PERS-1',
  companyId: 'company-1',
  companyName: 'Acme Inc.',
  managerDisplayName: 'Manager One',
  firstName: 'Ada',
  middleName: null,
  lastName: 'Lovelace',
  preferredName: null,
  displayName: 'Ada Lovelace',
  photoPath: null,
  primaryEmail: 'ada@example.com',
  primaryPhone: null,
  primaryMobile: null,
  createdAt: '2026-01-15T12:00:00.000Z',
  createdBy: 'user-1',
  updatedAt: '2026-01-15T12:00:00.000Z',
  updatedBy: 'user-1',
};

describe('mhdPersonToListRow', () => {
  it('maps a person to the shared list row shape', () => {
    expect(mhdPersonToListRow(person)).toEqual({
      id: 'person-1',
      name: 'Ada Lovelace',
      detail: 'Acme Inc. · ada@example.com',
      statusLabel: '—',
      stage: 'done',
      date: mhdFormatDate(person.createdAt),
      owner: 'Manager One',
      cells: {
        company: 'Acme Inc.',
        name: 'Ada Lovelace',
        address: '—',
        phone: '—',
        email: 'ada@example.com',
      },
    });
  });

  it('uses placeholders when fields are missing', () => {
    expect(
      mhdPersonToListRow({
        ...person,
        companyName: null,
        primaryEmail: null,
        managerDisplayName: null,
      }),
    ).toMatchObject({ detail: '—', owner: '—', statusLabel: '—', stage: 'done' });
  });
});

describe('employment state mapping', () => {
  it('shows the current employment state and stage', () => {
    expect(mhdPersonToListRow(person, { 'person-1': 'ON_LEAVE' })).toMatchObject({
      statusLabel: 'On Leave',
      stage: 'open',
    });
    expect(mhdPersonToListRow(person, { 'person-1': 'SEPARATED' })).toMatchObject({
      statusLabel: 'Separated',
      stage: 'act',
    });
    expect(mhdPersonToListRow(person, { 'person-1': 'ACTIVE' })).toMatchObject({
      statusLabel: 'Active',
      stage: 'done',
    });
  });

  it('labels people without a state as a dash', () => {
    expect(mhdEmploymentStateLabel(undefined)).toBe('—');
    expect(mhdEmploymentStage(undefined)).toBe('done');
  });
});
