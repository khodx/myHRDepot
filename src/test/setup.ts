import '@testing-library/jest-dom/vitest';

// jsdom has no layout engine and doesn't implement ResizeObserver. Components
// that measure their own size (e.g. shrink-to-fit text) need this stub to
// avoid a ReferenceError in tests; it never actually fires (no real layout).
if (typeof globalThis.ResizeObserver === 'undefined') {
  class MhdNoopResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = MhdNoopResizeObserver as unknown as typeof ResizeObserver;
}

// Node's own experimental `localStorage` global can shadow jsdom's and has no methods when
// no storage file is configured. Install a complete in-memory Storage so tests that use
// localStorage behave like a browser.
function mhdInstallMemoryStorage(name: 'localStorage' | 'sessionStorage') {
  const existing = (globalThis as Record<string, unknown>)[name] as Storage | undefined;
  if (existing && typeof existing.clear === 'function') return;
  const store = new Map<string, string>();
  const memoryStorage: Storage = {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key) => store.get(key) ?? null,
    key: (index) => Array.from(store.keys())[index] ?? null,
    removeItem: (key) => {
      store.delete(key);
    },
    setItem: (key, value) => {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(globalThis, name, { value: memoryStorage, configurable: true });
}

mhdInstallMemoryStorage('localStorage');
mhdInstallMemoryStorage('sessionStorage');
