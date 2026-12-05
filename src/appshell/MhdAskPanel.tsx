import { useEffect, useMemo, useRef, useState } from 'react';

import { MhdButton } from '@/components/ui/MhdButton';
import { useMhdAuth } from '@/features/authentication/Hook';
import { mhdMatchAsk } from './mhdAskMatcher';
import { mhdVisibleNavGroups } from './mhdNav';

export interface MhdAskPanelProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

interface AskMessage {
  role: 'assistant' | 'user';
  text: string;
}

export function MhdAskPanel({ open, onClose, onNavigate }: MhdAskPanelProps) {
  if (!open) return null;
  return <MhdAskPanelBody onClose={onClose} onNavigate={onNavigate} />;
}

function MhdAskPanelBody({
  onClose,
  onNavigate,
}: Pick<MhdAskPanelProps, 'onClose' | 'onNavigate'>) {
  const { roles, profile } = useMhdAuth();
  const [messages, setMessages] = useState<AskMessage[]>([]);
  const [query, setQuery] = useState('');
  const modules = useMemo(
    () => mhdVisibleNavGroups(roles).flatMap((group) => group.items),
    [roles],
  );
  const firstName = profile?.firstName || profile?.displayName?.split(' ')[0] || 'there';
  const greeting = `Hi ${firstName}, I can open any module you have access to. Ask me where something is.`;
  const visibleMessages = messages.length
    ? messages
    : [{ role: 'assistant' as const, text: greeting }];

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const send = (value: string) => {
    const text = value.trim();
    if (!text) return;
    const result = mhdMatchAsk(text, roles);
    inputRef.current?.focus();
    setMessages((current) => [
      ...(current.length ? current : [{ role: 'assistant' as const, text: greeting }]),
      { role: 'user', text },
      { role: 'assistant', text: result.reply },
    ]);
    setQuery('');
    if (result.path) onNavigate(result.path);
  };

  return (
    <div className="askp" role="dialog" aria-label="Ask myHRDepot assistant">
      <div className="askh">
        <div>
          <b>Ask myHRDepot</b>
          <small>Assistant &middot; navigation help</small>
        </div>
        <button type="button" className="x" onClick={onClose} aria-label="Close assistant">
          &times;
        </button>
      </div>
      <div className="askm">
        {visibleMessages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`am ${message.role === 'user' ? 'u' : 'b'}`}
          >
            {message.text}
          </div>
        ))}
      </div>
      {messages.length === 0 && (
        <div className="askchips">
          {modules.map((module) => (
            <MhdButton key={module.key} onClick={() => send(`Open ${module.label}`)}>
              Open {module.label}
            </MhdButton>
          ))}
        </div>
      )}
      <form
        className="askf"
        onSubmit={(event) => {
          event.preventDefault();
          send(query);
        }}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask where something is&hellip;"
          autoComplete="off"
          aria-label="Ask a question"
        />
        <MhdButton variant="primary" type="submit">
          Send
        </MhdButton>
      </form>
    </div>
  );
}
