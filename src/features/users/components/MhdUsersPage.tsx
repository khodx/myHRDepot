import { useNavigate } from 'react-router-dom';

import { MhdListPage } from '@/components/ui/MhdListPage';
import { useMhdPlatformUsers } from '../Hook';
import { mhdPlatformUsersToListRows } from '../mhdUserListRows';

export function MhdUsersPage() {
  const navigate = useNavigate();
  const usersQuery = useMhdPlatformUsers({ companyId: 'ALL', searchTerm: '' });
  const errorMessage = usersQuery.error
    ? usersQuery.error instanceof Error
      ? usersQuery.error.message
      : String(usersQuery.error)
    : null;

  return (
    <MhdListPage
      title="Users"
      rows={mhdPlatformUsersToListRows(usersQuery.data ?? [])}
      isLoading={usersQuery.isLoading}
      errorMessage={errorMessage}
      onOpenRow={(id) => navigate(`/users/${id}`)}
      onNew={() => undefined}
      hasNewAction={false}
    />
  );
}
