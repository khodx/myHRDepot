import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdCurrentEmploymentStates, useMhdPeople } from '../Hook';
import { mhdPeopleColumns, mhdPeopleToListRows } from '../mhdPeopleListRows';

export function MhdPeoplePage() {
  const navigate = useNavigate();
  const peopleQuery = useMhdPeople({ companyId: 'ALL', searchTerm: '' });
  const statesQuery = useMhdCurrentEmploymentStates();

  return (
    <MhdListPage
      title="People"
      columns={mhdPeopleColumns}
      rows={mhdPeopleToListRows(peopleQuery.people, statesQuery.data)}
      isLoading={peopleQuery.isLoading || statesQuery.isLoading}
      errorMessage={
        peopleQuery.errorMessage ?? (statesQuery.error ? statesQuery.error.message : null)
      }
      onOpenRow={(id) => navigate(`/people/${id}`)}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
