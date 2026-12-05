import { useNavigate, useParams } from 'react-router-dom';

import { MhdOverviewCards, MhdRecordPage } from '@/components/ui/MhdRecordPage';
import { mhdFormatDate } from '@/utils/mhdDateFormat';
import { useMhdPerson, useMhdPersonCurrentEmploymentState } from '../Hook';
import { mhdEmploymentStage, mhdEmploymentStateLabel } from '../mhdPeopleListRows';

export function MhdPersonRecordPage() {
  const navigate = useNavigate();
  const { personId } = useParams<{ personId: string }>();
  const personQuery = useMhdPerson(personId ?? '');
  const employmentQuery = useMhdPersonCurrentEmploymentState(personId ?? null);
  const person = personQuery.data;
  const employmentState = employmentQuery.data;

  const record = person
    ? {
        id: person.id,
        title: person.displayName,
        subtitle: person.companyName || '—',
        statusLabel: mhdEmploymentStateLabel(employmentState?.state),
        stage: mhdEmploymentStage(employmentState?.state),
        overview: [
          { label: 'Display Name', value: person.displayName },
          { label: 'Company', value: person.companyName || '—' },
          { label: 'Manager', value: person.managerDisplayName || '—' },
          { label: 'Email', value: person.primaryEmail || '—' },
          { label: 'Phone', value: person.primaryPhone || '—' },
          { label: 'Mobile', value: person.primaryMobile || '—' },
          { label: 'Reference', value: person.referenceId },
          { label: 'Created', value: mhdFormatDate(person.createdAt) },
          { label: 'Employment', value: mhdEmploymentStateLabel(employmentState?.state) },
        ],
      }
    : null;

  const errorMessage = personQuery.error
    ? personQuery.error instanceof Error
      ? personQuery.error.message
      : String(personQuery.error)
    : employmentQuery.error
      ? employmentQuery.error instanceof Error
        ? employmentQuery.error.message
        : String(employmentQuery.error)
      : null;

  return (
    <MhdRecordPage
      moduleLabel="Person"
      listPath="/people"
      record={record}
      isLoading={personQuery.isLoading || employmentQuery.isLoading}
      errorMessage={errorMessage}
      mode="view"
      tabs={[
        {
          key: 'overview',
          label: 'Overview',
          content: <MhdOverviewCards overview={record?.overview ?? []} />,
        },
      ]}
      fields={[]}
      onSave={async () => undefined}
      onDelete={async () => undefined}
      onEdit={() => undefined}
      onCancel={() => navigate(`/people/${personId}`)}
      canEdit={false}
      canDelete={false}
    />
  );
}
