// instrumentation.ts
export async function register() {
  if (typeof window !== "undefined") return; // browser: do nothing

  // Node 22+/26 defines localStorage on globalThis as a getter that warns
  // ("--localstorage-file was not provided") the first time it is accessed
  // on the server. Replace it before any app or dependency touches it.
  const store = new Map<string, string>();

  const shim = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  };

  try {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      enumerable: true,
      writable: true,
      value: shim,
    });
  } catch {
    // If the runtime marks it non-configurable, ignore — SSR code should
    // still guard with typeof window === "undefined".
  }
}
