import { mhdFormatDate } from '@/utils/mhdDateFormat';

import type { MhdListColumn, MhdListRow } from '@/components/ui/mhdListTypes';
import type { MhdPerson } from './Types';

export const mhdPeopleColumns: MhdListColumn[] = [
  { key: 'company', label: 'Company', width: '17%' },
  { key: 'name', label: 'First and Last Name', link: true },
  { key: 'address', label: 'Address' },
  { key: 'phone', label: 'Phone' },
  { key: 'email', label: 'Email', width: '26%' },
  { key: 'status', label: 'Status', kind: 'status' },
];

function personDetail(person: MhdPerson): string {
  const details = [person.companyName, person.primaryEmail].filter((detail): detail is string =>
    Boolean(detail),
  );

  return details.length > 0 ? details.join(' · ') : '—';
}

export type MhdPeopleEmploymentStates = Record<string, string>;

/** Employment state -> list stage: leaving/suspended needs attention, pre-hire and leave are open. */
export function mhdEmploymentStage(state: string | null | undefined): MhdListRow['stage'] {
  if (state === 'SUSPENDED' || state === 'SEPARATED') return 'act';
  if (
    state === 'ON_LEAVE' ||
    state === 'PRE_HIRE' ||
    state === 'CANDIDATE' ||
    state === 'APPLICANT'
  ) {
    return 'open';
  }
  return 'done';
}

export function mhdEmploymentStateLabel(state: string | null | undefined): string {
  if (!state) return '—';
  return state
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function mhdPersonToListRow(
  person: MhdPerson,
  states: MhdPeopleEmploymentStates = {},
): MhdListRow {
  const state = states[person.id];
  return {
    id: person.id,
    name: person.displayName,
    detail: personDetail(person),
    statusLabel: mhdEmploymentStateLabel(state),
    stage: mhdEmploymentStage(state),
    date: mhdFormatDate(person.createdAt),
    owner: person.managerDisplayName || '—',
    // The people table stores no address; phone falls back to the primary mobile.
    cells: {
      company: person.companyName || '—',
      name: [person.firstName, person.lastName].filter(Boolean).join(' ') || person.displayName,
      address: '—',
      phone: person.primaryPhone || person.primaryMobile || '—',
      email: person.primaryEmail || '—',
    },
  };
}

export function mhdPeopleToListRows(
  people: MhdPerson[],
  states: MhdPeopleEmploymentStates = {},
): MhdListRow[] {
  return people.map((person) => mhdPersonToListRow(person, states));
}
