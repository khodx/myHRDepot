import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { MhdOverviewCards, MhdRecordPage } from '@/components/ui/MhdRecordPage';
import { mhdFormatDate } from '@/utils/mhdDateFormat';
import { mhdCreateCompanySchema, mhdUpdateCompanySchema } from '../Schemas';
import { useMhdCompany, useMhdCreateCompany, useMhdUpdateCompany } from '../Hook';

const emptyCompanyFields = [
  { key: 'companyName', label: 'Company Name', value: '', type: 'text' as const },
  { key: 'industry', label: 'Industry', value: '', type: 'text' as const },
  { key: 'employeeCount', label: 'Employee Count', value: '', type: 'text' as const },
  {
    key: 'headquartersLocation',
    label: 'Headquarters Location',
    value: '',
    type: 'text' as const,
  },
];

function validationMessage(error: { issues: { message: string }[] }) {
  return error.issues.map((issue) => issue.message).join(' ');
}

export function MhdCompanyRecordPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { companyId } = useParams<{ companyId: string }>();
  const isNew = location.pathname === '/companies/new';
  const isEdit = !isNew && location.pathname.endsWith('/edit');
  const mode = isNew ? 'new' : isEdit ? 'edit' : 'view';
  const companyQuery = useMhdCompany(isNew ? '' : (companyId ?? ''));
  const createCompany = useMhdCreateCompany();
  const updateCompany = useMhdUpdateCompany(companyId ?? '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const company = companyQuery.data;
  const queryError = companyQuery.error
    ? companyQuery.error instanceof Error
      ? companyQuery.error.message
      : String(companyQuery.error)
    : null;
  const errorMessage = validationError ?? queryError;

  const fields =
    company && !isNew
      ? [
          {
            key: 'companyName',
            label: 'Company Name',
            value: company.companyName,
            type: 'text' as const,
          },
          {
            key: 'industry',
            label: 'Industry',
            value: company.industry ?? '',
            type: 'text' as const,
          },
          {
            key: 'employeeCount',
            label: 'Employee Count',
            value: company.employeeCount?.toString() ?? '',
            type: 'text' as const,
          },
          {
            key: 'headquartersLocation',
            label: 'Headquarters Location',
            value: company.headquartersLocation ?? '',
            type: 'text' as const,
          },
        ]
      : emptyCompanyFields;

  const save = async (values: Record<string, string>) => {
    setValidationError(null);
    const employeeCount =
      values.employeeCount.trim() === '' ? null : Number(values.employeeCount);
    const input = {
      companyName: values.companyName,
      industry: values.industry.trim() || null,
      employeeCount,
      headquartersLocation: values.headquartersLocation.trim() || null,
    };
    const result = (isNew ? mhdCreateCompanySchema : mhdUpdateCompanySchema).safeParse(input);

    if (!result.success) {
      setValidationError(validationMessage(result.error));
      return;
    }

    try {
      const savedCompany = isNew
        ? await createCompany.mutateAsync(result.data)
        : await updateCompany.mutateAsync(result.data);
      navigate(`/companies/${savedCompany.id}`);
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : String(error));
    }
  };

  const record = company
    ? {
        id: company.id,
        title: company.companyName,
        subtitle: company.headquartersLocation || '—',
        statusLabel: company.industry || '—',
        stage: 'done' as const,
        overview: [
          { label: 'Industry', value: company.industry || '—' },
          { label: 'Employees', value: company.employeeCount?.toString() ?? '—' },
          { label: 'Headquarters', value: company.headquartersLocation || '—' },
          { label: 'Reference', value: company.referenceId },
          { label: 'Created', value: mhdFormatDate(company.createdAt) },
        ],
      }
    : null;

  return (
    <MhdRecordPage
      moduleLabel="Company"
      listPath="/companies"
      record={record}
      isLoading={!isNew && companyQuery.isLoading}
      errorMessage={errorMessage}
      mode={mode}
      tabs={[
        {
          key: 'overview',
          label: 'Overview',
          content: <MhdOverviewCards overview={record?.overview ?? []} />,
        },
      ]}
      fields={fields}
      onSave={save}
      onDelete={async () => undefined}
      onEdit={() => navigate(`/companies/${companyId}/edit`)}
      onCancel={() => navigate(isNew ? '/companies' : `/companies/${companyId}`)}
      canEdit={!isNew}
      canDelete={false}
    />
  );
}
