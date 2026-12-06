import { useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { MhdButton } from '@/components/ui/MhdButton';
import { MhdIcon } from '@/components/ui/MhdIcon';
import { useMhdAuth } from '@/features/authentication/Hook';
import { MhdImpersonationBanner } from '@/features/authentication/components/MhdImpersonationBanner';
import { MhdPersonaSwitcher } from '@/features/authentication/components/MhdPersonaSwitcher';
import { mhdClassNames } from '@/utils/mhdClassNames';
import { MhdCommandPalette } from './MhdCommandPalette';
import { MhdAskPanel } from './MhdAskPanel';
import { mhdFindNavItem, mhdVisibleNavGroups, type MhdNavGroup } from './mhdNav';
import { useMhdRecentModules } from './useMhdRecentModules';
import { useMhdStableControlWidths } from './useMhdStableControlWidths';

function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function MhdAppShell() {
  useMhdStableControlWidths();
  const navigate = useNavigate();
  const location = useLocation();
  const { roles, profile, signOut } = useMhdAuth();
  const { recent, record } = useMhdRecentModules();
  const groups = useMemo(() => mhdVisibleNavGroups(roles), [roles]);
  const activeItem = mhdFindNavItem(location.pathname);
  const activeGroup = groups.find((group) =>
    group.items.some((item) => item.key === activeItem?.key),
  );
  const [openGroups, setOpenGroups] = useState<string[]>(activeGroup ? [activeGroup.label] : []);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);

  useEffect(() => {
    if (activeItem) record(activeItem.key);
  }, [activeItem, record]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(true);
      }
      if (event.key === 'Escape') {
        setProfileOpen(false);
        setAppsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const displayName = profile?.displayName || profile?.email || 'User';
  const recentItems = recent
    .map((key) => groups.flatMap((group) => group.items).find((item) => item.key === key))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const goTo = (path: string, key?: string) => {
    if (key) record(key);
    navigate(path);
  };
  const toggleGroup = (group: MhdNavGroup) => {
    setOpenGroups((current) =>
      current.includes(group.label)
        ? current.filter((label) => label !== group.label)
        : [...current, group.label],
    );
  };

  return (
    <div id="app" className="sh-tree ct-page">
      <MhdImpersonationBanner />
      <header className="top">
        <div className="brand">
          my<b>HR</b>Depot
        </div>
        <MhdButton variant="ghost" className="allapps" onClick={() => navigate('/')}>
          <MhdIcon name="apps" /> All Apps
        </MhdButton>
        {activeItem && (
          <>
            <span className="bcs">›</span>
            <b>{activeItem.label}</b>
          </>
        )}
        <div className="sp" />
        <button
          type="button"
          className="btn ask"
          aria-haspopup="dialog"
          title="Ask the assistant"
          onClick={() => setAskOpen((current) => !current)}
        >
          <MhdIcon name="sparkle" />
          <span>Ask</span>
        </button>
        <button type="button" className="cmdk" onClick={() => setPaletteOpen(true)}>
          <span>Search or jump to…</span>
          <kbd>Ctrl K</kbd>
        </button>
        <MhdPersonaSwitcher />
        <button
          type="button"
          className="av"
          title={`${displayName}, ${roles.join(', ')}`}
          onClick={() => setProfileOpen((current) => !current)}
        >
          {initials(displayName)}
        </button>
        {profileOpen && (
          <div className="popwrap" role="presentation" onMouseDown={() => setProfileOpen(false)}>
            <div
              className="cmd profile-menu"
              role="dialog"
              aria-label="Account menu"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <b>{displayName}</b>
              {roles.map((role) => (
                <small key={role}>{role}</small>
              ))}
              <MhdButton onClick={() => void signOut()}>Sign Out</MhdButton>
            </div>
          </div>
        )}
        <MhdAskPanel
          open={askOpen}
          onClose={() => setAskOpen(false)}
          onNavigate={(path) => navigate(path)}
        />
      </header>
      <div className="strip rc">
        <small>Recent</small>
        {recentItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className="sc"
            onClick={() => goTo(item.path, item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="shell">
        <nav className="tree light tw-n">
          <div className="th">
            <MhdButton
              variant="ghost"
              className="ab"
              title="Open all apps"
              aria-haspopup="dialog"
              onClick={() => setAppsOpen(true)}
            >
              <MhdIcon name="apps" />
              <span>Apps</span>
            </MhdButton>
          </div>
          {groups.map((group) => {
            const isOpen = openGroups.includes(group.label);
            return (
              <div className="grp" key={group.label}>
                <h6>
                  <button type="button" onClick={() => toggleGroup(group)}>
                    {group.label}
                    <i>{isOpen ? '−' : '+'}</i>
                  </button>
                </h6>
                {isOpen &&
                  group.items.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className={mhdClassNames('ni', activeItem?.key === item.key && 'on')}
                      title={item.label}
                      onClick={() => goTo(item.path, item.key)}
                    >
                      <MhdIcon name={item.icon} />
                      <span>{item.label}</span>
                      {item.count !== undefined && <em>{item.count}</em>}
                    </button>
                  ))}
              </div>
            );
          })}
        </nav>
        <main className="main">
          <div className="view">
            <Outlet />
          </div>
        </main>
      </div>
      {appsOpen && (
        <div className="popwrap" role="presentation" onMouseDown={() => setAppsOpen(false)}>
          <div
            className="pop"
            role="dialog"
            aria-modal="true"
            aria-label="All apps"
            onMouseDown={(event) => event.stopPropagation()}
          >
            {groups.map((group) => (
              <section key={group.label}>
                <h5>{group.label}</h5>
                <div className="tiles s">
                  {group.items.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      className="tile"
                      onClick={() => {
                        setAppsOpen(false);
                        goTo(item.path, item.key);
                      }}
                    >
                      <span className="ti">
                        <MhdIcon name={item.icon} />
                      </span>
                      <b>{item.label}</b>
                      {item.count !== undefined && <small>{item.count} records</small>}
                      {item.count !== undefined && <em>{item.count}</em>}
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
      <MhdCommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
