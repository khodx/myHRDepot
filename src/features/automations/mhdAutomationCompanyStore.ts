/**
 * Remembers which company a Platform Admin is looking at on the Automations pages, per signed-in
 * user and per browser tab, so Rules, Run History and the detail pages stay on the same company.
 * It is only a UI preference: the database still decides what the caller may see.
 */
const listeners = new Set<() => void>();

const storageKey = (userId: string) => `mhd-automation-company:${userId}`;

export function mhdReadAutomationCompany(userId: string | null): string | null {
  if (!userId) return null;
  return window.sessionStorage.getItem(storageKey(userId));
}

export function mhdWriteAutomationCompany(userId: string | null, companyId: string): void {
  if (!userId) return;
  window.sessionStorage.setItem(storageKey(userId), companyId);
  listeners.forEach((listener) => listener());
}

export function mhdSubscribeAutomationCompany(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
