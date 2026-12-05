import { useNavigate, useParams } from 'react-router-dom';

import { MhdOverviewCards, MhdRecordPage } from '@/components/ui/MhdRecordPage';
import { mhdFormatDateTime } from '@/utils/mhdDateFormat';
import { useMhdAutomationRun } from '../Hook';
import { mhdAutomationRunStage, mhdAutomationStatusLabel } from '../mhdAutomationListRows';

export function MhdAutomationRunRecordPage() {
  const navigate = useNavigate();
  const { runId } = useParams<{ runId: string }>();
  const query = useMhdAutomationRun(runId ?? null);
  const run = query.data;

  const record = run
    ? {
        id: run.id,
        title: run.referenceId,
        subtitle: run.rule?.name ?? '—',
        statusLabel: mhdAutomationStatusLabel(run.status),
        stage: mhdAutomationRunStage(run.status),
        overview: [
          { label: 'Rule', value: run.rule?.name ?? '—' },
          { label: 'Status', value: mhdAutomationStatusLabel(run.status) },
          { label: 'Event', value: run.event.eventTypeKey },
          { label: 'Started', value: mhdFormatDateTime(run.startedAt) },
          { label: 'Finished', value: mhdFormatDateTime(run.finishedAt) },
          { label: 'Chain Depth', value: String(run.depth) },
        ],
      }
    : null;

  return (
    <MhdRecordPage
      moduleLabel="Run"
      listPath="/automations/runs"
      record={record}
      isLoading={query.isLoading}
      errorMessage={query.error ? query.error.message : null}
      mode="view"
      tabs={[
        {
          key: 'overview',
          label: 'Overview',
          content: (
            <>
              <MhdOverviewCards overview={record?.overview ?? []} />
              {run?.errorText ? (
                <section className="cd2">
                  <h6>Error</h6>
                  <p>{run.errorText}</p>
                </section>
              ) : null}
            </>
          ),
        },
        {
          key: 'steps',
          label: 'Steps',
          content: (
            <section className="cd2">
              <h6>What Ran</h6>
              {run && run.steps.length > 0 ? (
                <dl className="kv2">
                  {run.steps.map((step) => (
                    <div key={step.id}>
                      <dt>{`${step.sortOrder + 1}. ${step.actionTypeKey}`}</dt>
                      <dd>
                        {`${mhdAutomationStatusLabel(step.status)} · ${step.attempts} attempt${
                          step.attempts === 1 ? '' : 's'
                        }${step.lastError ? ` · ${step.lastError}` : ''}`}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>No steps ran.</p>
              )}
            </section>
          ),
        },
        {
          key: 'event',
          label: 'Event',
          content: (
            <section className="cd2">
              <h6>What Triggered It</h6>
              <dl className="kv2">
                <div>
                  <dt>Reference</dt>
                  <dd>{run?.event.referenceId ?? '—'}</dd>
                </div>
                <div>
                  <dt>Occurred</dt>
                  <dd>{mhdFormatDateTime(run?.event.occurredAt)}</dd>
                </div>
                <div>
                  <dt>Sensitivity</dt>
                  <dd>{run?.event.sensitivityLevel ?? '—'}</dd>
                </div>
              </dl>
              {run?.event.payloadVisible ? (
                <pre>{JSON.stringify(run.event.payload, null, 2)}</pre>
              ) : (
                <p>The event details are withheld at your access level.</p>
              )}
            </section>
          ),
        },
      ]}
      fields={[]}
      onSave={async () => undefined}
      onDelete={async () => undefined}
      onEdit={() => undefined}
      onCancel={() => navigate(`/automations/runs/${runId}`)}
      canEdit={false}
      canDelete={false}
    />
  );
}
