"use client";

import { useSyncExternalStore } from "react";

let introDone = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (!introDone) {
    introDone = true;
    listeners.forEach((cb) => cb());
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => introDone,
    () => false
  );
}
