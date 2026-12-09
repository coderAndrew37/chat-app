// lib/store.ts
"use client";

import { read, write, defaults, type DashboardState } from "./storage";

type Listener = () => void;

const listeners = new Set<Listener>();

let serverSnapshot: DashboardState = defaults();
let cache: DashboardState | null = null;

function getSnapshot(): DashboardState {
  if (cache === null) {
    try {
      cache = read();
    } catch (err) {
      // read() should never throw, but if it does, don't brick the app
      console.error("[store.getSnapshot] read() failed:", err);
      cache = defaults();
    }
  }
  return cache;
}

function getServerSnapshot(): DashboardState {
  return serverSnapshot;
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setState(next: DashboardState) {
  cache = next;
  serverSnapshot = next;
  write(next);
  for (const l of listeners) l();
}

function patchState(updater: (current: DashboardState) => DashboardState) {
  setState(updater(getSnapshot()));
}

export const dashboardStore = {
  subscribe,
  getSnapshot,
  getServerSnapshot,
  setState,
  patchState,
};
