import { useState, type ReactNode } from 'react';
import { MhdAssistantContext } from './assistantContextValue';

export function MhdAssistantProvider({ children }: { children: ReactNode }) {
  const [, setIsOpen] = useState(false);

  return (
    <MhdAssistantContext.Provider value={{ openAssistant: () => setIsOpen(true) }}>
      {children}
    </MhdAssistantContext.Provider>
  );
}
