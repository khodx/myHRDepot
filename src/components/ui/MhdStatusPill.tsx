import type { PropsWithChildren } from 'react';

export function MhdStatusPill({
  tone,
  children,
}: PropsWithChildren<{ tone: 'done' | 'open' | 'act' }>) {
  return <span className={`pill ${tone}`}>{children}</span>;
}
