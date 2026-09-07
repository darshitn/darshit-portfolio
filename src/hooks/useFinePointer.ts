import { useSyncExternalStore } from "react";

const query: MediaQueryList | null =
  typeof window !== "undefined" ? window.matchMedia("(pointer: fine)") : null;

function subscribe(callback: () => void) {
  query?.addEventListener("change", callback);
  return () => query?.removeEventListener("change", callback);
}

function getSnapshot() {
  return query?.matches ?? false;
}

/** Reactive `(pointer: fine)` check — stays correct if the pointer configuration changes. */
export default function useFinePointer(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
