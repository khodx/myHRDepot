import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { MhdButton } from '@/components/ui/MhdButton';
import { MhdOverviewCards, MhdRecordPage } from '@/components/ui/MhdRecordPage';
import { mhdFormatDate } from '@/utils/mhdDateFormat';
import {
  useMhdDeactivatePlatformUser,
  useMhdDeletePlatformUser,
  useMhdPlatformUser,
  useMhdReactivatePlatformUser,
} from '../Hook';

export function MhdUserRecordPage() {
  const navigate = useNavigate();
  const { userId } = useParams<{ userId: string }>();
  const mode = 'view' as const;
  const userQuery = useMhdPlatformUser(userId ?? '');
  const deactivateUser = useMhdDeactivatePlatformUser();
  const reactivateUser = useMhdReactivatePlatformUser();
  const deleteUser = useMhdDeletePlatformUser();
  const [actionError, setActionError] = useState<string | null>(null);

  const user = userQuery.data;
  const queryError = userQuery.error
    ? userQuery.error instanceof Error
      ? userQuery.error.message
      : String(userQuery.error)
    : null;

  const toggleDeactivation = async () => {
    if (!user) return;
    setActionError(null);
    try {
      await (user.deactivatedAt
        ? reactivateUser.mutateAsync(user.id)
        : deactivateUser.mutateAsync(user.id));
    } catch (error) {
      setActionError(error instanceof Error ? error.message : String(error));
    }
  };

  const record = user
    ? {
        id: user.id,
        title: user.personDisplayName || user.email,
        subtitle: user.email,
        statusLabel: user.deactivatedAt ? 'Deactivated' : 'Active',
        stage: user.deactivatedAt ? ('act' as const) : ('done' as const),
        overview: [
          { label: 'Email', value: user.email },
          { label: 'Company', value: user.companyName || '—' },
          { label: 'Person', value: user.personDisplayName || '—' },
          { label: 'Administrator', value: user.isAdmin ? 'Yes' : 'No' },
          { label: 'Status', value: user.deactivatedAt ? 'Deactivated' : 'Active' },
          { label: 'Created', value: mhdFormatDate(user.createdAt) },
        ],
      }
    : null;

  const actions = user ? (
    <>
      <MhdButton className="s" onClick={toggleDeactivation}>
        {user.deactivatedAt ? 'Reactivate' : 'Deactivate'}
      </MhdButton>
      {actionError && <p role="alert">{actionError}</p>}
    </>
  ) : null;

  return (
    <MhdRecordPage
      moduleLabel="User"
      listPath="/users"
      record={record}
      isLoading={userQuery.isLoading}
      errorMessage={queryError}
      mode={mode}
      tabs={[
        {
          key: 'overview',
          label: 'Overview',
          content: <MhdOverviewCards overview={record?.overview ?? []} />,
        },
      ]}
      fields={[]}
      onSave={async () => undefined}
      onDelete={async () => {
        if (user) {
          await deleteUser.mutateAsync(user.id);
          navigate('/users');
        }
      }}
      onEdit={() => undefined}
      onCancel={() => navigate(`/users/${userId}`)}
      canEdit={false}
      canDelete={Boolean(user)}
      extraActions={actions}
    />
  );
}
