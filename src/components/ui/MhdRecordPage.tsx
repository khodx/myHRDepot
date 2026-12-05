import { useState, type FormEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import { MhdButton } from './MhdButton';
import { MhdStatusPill } from './MhdStatusPill';
import type { MhdRecordView } from './mhdListTypes';

type MhdRecordField = {
  key: string;
  label: string;
  value: string;
  type: 'text' | 'select';
  options?: { value: string; label: string }[];
};

type MhdRecordTab = { key: string; label: string; content: ReactNode };

export type MhdOverviewCardsProps = Pick<MhdRecordView, 'overview' | 'nextStep'>;

export function MhdOverviewCards({ overview, nextStep }: MhdOverviewCardsProps) {
  return (
    <div className="g2">
      <div>
        <section className="cd2">
          <h6>Overview</h6>
          <dl className="kv2">
            {overview.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd style={{ overflowWrap: 'anywhere' }}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      {nextStep && (
        <div>
          <section className="cd2">
            <h6>Next step</h6>
            <p>{nextStep}</p>
          </section>
        </div>
      )}
    </div>
  );
}

export type MhdRecordPageProps = {
  moduleLabel: string;
  listPath: string;
  record: MhdRecordView | null;
  isLoading: boolean;
  errorMessage: string | null;
  mode: 'view' | 'edit' | 'new';
  tabs: MhdRecordTab[];
  fields: MhdRecordField[];
  onSave: (values: Record<string, string>) => Promise<void>;
  onDelete: () => Promise<void>;
  onEdit: () => void;
  onCancel: () => void;
  canEdit: boolean;
  canDelete: boolean;
  /** Module-specific buttons rendered in the action bar before Edit/Delete. */
  extraActions?: ReactNode;
};

export function MhdRecordPage({
  moduleLabel,
  listPath,
  record,
  isLoading,
  errorMessage,
  mode,
  tabs,
  fields,
  onSave,
  onDelete,
  onEdit,
  onCancel,
  canEdit,
  canDelete,
  extraActions,
}: MhdRecordPageProps) {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<string | null>(null);
  const activeTab = tabs.some((tab) => tab.key === selectedTab)
    ? (selectedTab ?? '')
    : (tabs[0]?.key ?? '');
  const fieldsSignature = JSON.stringify(fields.map((field) => [field.key, field.value]));
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [editsSignature, setEditsSignature] = useState(fieldsSignature);
  if (editsSignature !== fieldsSignature) {
    setEditsSignature(fieldsSignature);
    setEdits({});
  }
  const values: Record<string, string> = {
    ...Object.fromEntries(fields.map((field) => [field.key, field.value])),
    ...edits,
  };
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      await onSave(values);
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete();
    } finally {
      setIsDeleting(false);
      setDeleteOpen(false);
    }
  };

  if (isLoading) return <div className="recwrap mu">Loading…</div>;
  if (errorMessage) return <div className="recwrap mu">{errorMessage}</div>;
  if (mode === 'view' && !record) return <div className="recwrap mu">Record unavailable.</div>;

  const title = record?.title ?? `New ${moduleLabel} record`;
  const subtitle = record?.subtitle ?? '';

  return (
    <div className="recwrap">
      <div className="backbar">
        <MhdButton className="s" onClick={() => navigate(listPath)}>
          ← Back to {moduleLabel}
        </MhdButton>
        <span className="bcr">
          {moduleLabel} <i>/</i> <b>{title}</b>
        </span>
      </div>
      {mode === 'view' && record ? (
        <div className="recpage">
          <div className="mh">
            <div>
              <div className="crumb2">{moduleLabel} · Record</div>
              <h1>{record.title}</h1>
              <p>{record.subtitle}</p>
            </div>
            <div className="mhr">
              <MhdStatusPill tone={record.stage}>{record.statusLabel}</MhdStatusPill>
            </div>
          </div>
          <div className="macts">
            {extraActions}
            {canEdit && (
              <MhdButton className="s" onClick={onEdit}>
                Edit
              </MhdButton>
            )}
            {canDelete && (
              <MhdButton className="dok" onClick={() => setDeleteOpen(true)}>
                Delete
              </MhdButton>
            )}
          </div>
          <div className="dtabs mtabs" role="tablist" aria-label={`${moduleLabel} record sections`}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={activeTab === tab.key ? 'on' : ''}
                onClick={() => setSelectedTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mb">{tabs.find((tab) => tab.key === activeTab)?.content}</div>
        </div>
      ) : (
        <div className="det">
          <div className="dh">
            <div className="crumb2">
              {moduleLabel} · {mode === 'new' ? 'New' : 'Editing'}
            </div>
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <form className="dbody ef" onSubmit={submit}>
            {fields.map((field) => (
              <label key={field.key} htmlFor={`mhd-record-${field.key}`}>
                <span>{field.label}</span>
                {field.type === 'select' ? (
                  <select
                    id={`mhd-record-${field.key}`}
                    value={values[field.key] ?? ''}
                    onChange={(event) =>
                      setEdits((current) => ({ ...current, [field.key]: event.target.value }))
                    }
                  >
                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`mhd-record-${field.key}`}
                    value={values[field.key] ?? ''}
                    onChange={(event) =>
                      setEdits((current) => ({ ...current, [field.key]: event.target.value }))
                    }
                  />
                )}
              </label>
            ))}
            <div className="acts">
              <MhdButton variant="primary" type="submit" disabled={isSaving}>
                {isSaving ? 'Saving…' : 'Save Changes'}
              </MhdButton>
              <MhdButton onClick={onCancel}>Cancel</MhdButton>
            </div>
          </form>
        </div>
      )}
      <div className="backbar bottom">
        <MhdButton className="s" onClick={() => navigate(listPath)}>
          ← Back to {moduleLabel}
        </MhdButton>
      </div>
      {deleteOpen && (
        <div
          className="mod"
          onClick={(event) => event.target === event.currentTarget && setDeleteOpen(false)}
        >
          <div className="fmc dlg" role="alertdialog" aria-modal="true" aria-label="Delete record">
            <div className="fmh">
              <h2>Delete this record?</h2>
            </div>
            <div className="fmf">
              <MhdButton onClick={() => setDeleteOpen(false)}>Cancel</MhdButton>
              <span className="sp" />
              <MhdButton className="dok" onClick={confirmDelete} disabled={isDeleting}>
                {isDeleting ? 'Deleting…' : 'Delete'}
              </MhdButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
