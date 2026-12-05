import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { MhdIcon } from '@/components/ui/MhdIcon';
import { useMhdAuth } from '@/features/authentication/Hook';
import { mhdVisibleNavGroups, type MhdNavItem } from './mhdNav';

export interface MhdCommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function MhdCommandPalette({ open, onClose }: MhdCommandPaletteProps) {
  if (!open) return null;
  return <MhdCommandPaletteBody onClose={onClose} />;
}

function MhdCommandPaletteBody({ onClose }: Pick<MhdCommandPaletteProps, 'onClose'>) {
  const navigate = useNavigate();
  const { roles } = useMhdAuth();
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const modules = useMemo(
    () => mhdVisibleNavGroups(roles).flatMap((group) => group.items),
    [roles],
  );
  const filtered = useMemo(
    () => modules.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    [modules, query],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setHighlighted((current) => (filtered.length ? (current + 1) % filtered.length : 0));
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setHighlighted((current) =>
          filtered.length ? (current - 1 + filtered.length) % filtered.length : 0,
        );
      }
      if (event.key === 'Enter' && filtered[highlighted]) {
        navigate(filtered[highlighted].path);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, highlighted, navigate, onClose]);

  const goTo = (item: MhdNavItem) => {
    navigate(item.path);
    onClose();
  };

  return (
    <div className="popwrap" role="presentation" onMouseDown={onClose}>
      <div
        className="cmd"
        role="dialog"
        aria-label="Command palette"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setHighlighted(0);
          }}
          placeholder="Type a module or person…"
          aria-label="Type a module or person…"
          autoComplete="off"
        />
        <div id="cmdr">
          {filtered.map((item, index) => (
            <button
              key={item.key}
              type="button"
              className={index === highlighted ? 'on' : undefined}
              onMouseEnter={() => setHighlighted(index)}
              onClick={() => goTo(item)}
            >
              <MhdIcon name={item.icon} />
              <span>{item.label}</span>
              <small>Module</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
