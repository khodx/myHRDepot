import { useMhdCompanies } from '@/features/companies/Hook';

/**
 * Company for the Automations list pages. Editable only for the platform operator (see
 * mhdIsPlatformOperator); everyone else sees their own company, read-only (`readOnlyName`).
 * The company list is fetched only by the editable variant.
 */
export function MhdAutomationCompanyPicker({
  companyId,
  onChange,
  readOnlyName,
}: {
  companyId: string | null;
  onChange: (companyId: string) => void;
  readOnlyName: string | null;
}) {
  if (readOnlyName !== null) {
    return (
      <label className="company-pick">
        <span>Company</span>
        <input type="text" value={readOnlyName} readOnly aria-readonly="true" />
      </label>
    );
  }
  return <MhdEditableCompanyPicker companyId={companyId} onChange={onChange} />;
}

function MhdEditableCompanyPicker({
  companyId,
  onChange,
}: {
  companyId: string | null;
  onChange: (companyId: string) => void;
}) {
  const companies = useMhdCompanies({ searchTerm: '' });
  const options = [...(companies.data ?? [])].sort((a, b) =>
    a.companyName.localeCompare(b.companyName),
  );

  return (
    <label className="company-pick">
      <span>Company</span>
      <select
        value={companyId ?? ''}
        disabled={companies.isLoading}
        onChange={(event) => onChange(event.target.value)}
      >
        {companyId && !options.some((company) => company.id === companyId) && (
          <option value={companyId}>Current Company</option>
        )}
        {options.map((company) => (
          <option key={company.id} value={company.id}>
            {company.companyName}
          </option>
        ))}
      </select>
    </label>
  );
}
