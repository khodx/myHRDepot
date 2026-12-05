import { useMhdCompanies } from '@/features/companies/Hook';

/** Company choice for the Automations list pages. Only rendered for a Platform Admin, who may see every company. */
export function MhdAutomationCompanyPicker({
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
