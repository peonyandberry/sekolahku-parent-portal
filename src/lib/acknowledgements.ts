import { useSyncExternalStore } from "react";

/** Parent acknowledgements for programmes, kept in this browser only (demo, no backend). */
const KEY = "sekolahku-acknowledgements";
type AckMap = Record<string, string>;

const EMPTY: AckMap = {};
let state: AckMap = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = JSON.parse(window.localStorage.getItem(KEY) || "{}");
  } catch {
    state = EMPTY;
  }
}

function save(next: AckMap) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — keep in memory */
  }
  listeners.forEach((l) => l());
}

export function acknowledgeProgram(id: string) {
  load();
  save({ ...state, [id]: new Date().toISOString() });
}

export function withdrawAcknowledgement(id: string) {
  load();
  const next = { ...state };
  delete next[id];
  save(next);
}

export function useAcknowledgements() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => {
      load();
      return state;
    },
    () => EMPTY,
  );
}
