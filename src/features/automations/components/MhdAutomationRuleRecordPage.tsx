import { useNavigate, useParams } from 'react-router-dom';

import { MhdButton } from '@/components/ui/MhdButton';
import { MhdOverviewCards, MhdRecordPage } from '@/components/ui/MhdRecordPage';
import { mhdCanArmAutomations } from '@/appshell/mhdRouteAccess';
import { useMhdAuth } from '@/features/authentication/Hook';
import { mhdFormatDateTime } from '@/utils/mhdDateFormat';
import { useMhdAutomationRule, useMhdSetAutomationRuleActive } from '../Hook';
import { mhdAutomationRuleStage } from '../mhdAutomationListRows';

export function MhdAutomationRuleRecordPage() {
  const navigate = useNavigate();
  const { ruleId } = useParams<{ ruleId: string }>();
  const { roles, profile } = useMhdAuth();
  const query = useMhdAutomationRule(ruleId ?? null);
  const setActive = useMhdSetAutomationRuleActive(profile?.companyId ?? null);
  const rule = query.data;
  const canArm = mhdCanArmAutomations(roles);
  const errorMessage = query.error
    ? query.error.message
    : setActive.error
      ? setActive.error.message
      : null;

  const record = rule
    ? {
        id: rule.id,
        title: rule.name,
        subtitle: rule.eventType?.label ?? rule.eventTypeKey,
        statusLabel: rule.isActive ? 'Active' : 'Inactive',
        stage: mhdAutomationRuleStage(rule),
        overview: [
          { label: 'When This Happens', value: rule.eventType?.label ?? rule.eventTypeKey },
          { label: 'Status', value: rule.isActive ? 'Active' : 'Inactive' },
          { label: 'Highest Sensitivity', value: rule.maxSensitivity },
          {
            label: 'Armed',
            value: rule.authorizedAt ? mhdFormatDateTime(rule.authorizedAt) : 'Never',
          },
          { label: 'Created', value: mhdFormatDateTime(rule.createdAt) },
          { label: 'Reference', value: rule.referenceId },
        ],
      }
    : null;

  return (
    <MhdRecordPage
      moduleLabel="Automation"
      listPath="/automations"
      record={record}
      isLoading={query.isLoading}
      errorMessage={errorMessage}
      mode="view"
      tabs={[
        {
          key: 'overview',
          label: 'Overview',
          content: (
            <>
              <MhdOverviewCards overview={record?.overview ?? []} />
              <section className="cd2">
                <h6>Description</h6>
                <p>{rule?.description ?? '—'}</p>
              </section>
            </>
          ),
        },
        {
          key: 'conditions',
          label: 'Conditions',
          content: (
            <section className="cd2">
              <h6>Only When</h6>
              {rule && rule.conditions.length > 0 ? (
                <dl className="kv2">
                  {rule.conditions.map((condition) => (
                    <div key={condition.id}>
                      <dt>{`Group ${condition.groupIndex + 1}`}</dt>
                      <dd>{`${condition.path} ${condition.operator} ${JSON.stringify(condition.value)}`}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>Runs every time this happens.</p>
              )}
            </section>
          ),
        },
        {
          key: 'actions',
          label: 'Actions',
          content: (
            <section className="cd2">
              <h6>Then Do</h6>
              {rule && rule.actions.length > 0 ? (
                <dl className="kv2">
                  {rule.actions.map((action) => (
                    <div key={action.id}>
                      <dt>{`${action.sortOrder + 1}. ${action.actionLabel}`}</dt>
                      <dd>
                        {`Needs ${action.minRole}${
                          action.delaySeconds > 0 ? ` · Waits ${action.delaySeconds}s` : ''
                        }${action.continueOnError ? ' · Continues On Error' : ''}`}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>No actions.</p>
              )}
            </section>
          ),
        },
      ]}
      fields={[]}
      onSave={async () => undefined}
      onDelete={async () => undefined}
      onEdit={() => undefined}
      onCancel={() => navigate(`/automations/rules/${ruleId}`)}
      canEdit={false}
      canDelete={false}
      extraActions={
        canArm && rule ? (
          <MhdButton
            className="s"
            disabled={setActive.isPending}
            onClick={() => setActive.mutate({ ruleId: rule.id, isActive: !rule.isActive })}
          >
            {rule.isActive ? 'Disarm' : 'Arm'}
          </MhdButton>
        ) : null
      }
    />
  );
}
