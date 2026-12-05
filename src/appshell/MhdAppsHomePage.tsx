import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { MhdIcon } from '@/components/ui/MhdIcon';
import { useMhdAuth } from '@/features/authentication/Hook';
import { mhdVisibleNavGroups } from './mhdNav';

function greetingForHour(hour: number): string {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function MhdAppsHomePage() {
  const navigate = useNavigate();
  const { roles, profile } = useMhdAuth();
  const groups = useMemo(() => mhdVisibleNavGroups(roles), [roles]);
  const counts = groups.flatMap((group) => group.items).filter((item) => item.count !== undefined);
  const attentionTotal = counts.reduce((total, item) => total + (item.count ?? 0), 0);
  const firstName =
    profile?.firstName || profile?.preferredName || profile?.displayName?.split(' ')[0] || 'there';

  return (
    <div className="home">
      <h2>
        {greetingForHour(new Date().getHours())}, {firstName}
      </h2>
      {counts.length > 0 && (
        <p className="sub">
          {attentionTotal} items need your attention across {counts.length} modules.
        </p>
      )}
      {groups.map((group) => (
        <section key={group.label}>
          <h5>{group.label}</h5>
          <div className="tiles">
            {group.items.map((item) => (
              <button
                key={item.key}
                type="button"
                className="tile"
                onClick={() => navigate(item.path)}
              >
                <span className="ti">
                  <MhdIcon name={item.icon} />
                </span>
                <b>{item.label}</b>
                {item.count !== undefined && <small className="sub">{item.count} records</small>}
                {item.count !== undefined && <em>{item.count}</em>}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
