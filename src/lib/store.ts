"use client";

import { useSyncExternalStore } from "react";
import { byId } from "./benefits";
import type { Profile } from "./profile";

/** Everything lives only in this browser. Nothing is sent anywhere. */
export type Pick = { id: string; spend?: number; done?: boolean };
type Saved = { profile: Profile; picks: Pick[] };

const KEY = "student-id-benefits";
const EMPTY: Saved = { profile: {}, picks: [] };
const listeners = new Set<() => void>();
let current: Saved | null = null;

function read(): Saved {
  if (current) return current;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    current = raw?.profile && Array.isArray(raw.picks)
      ? { profile: raw.profile, picks: raw.picks.filter((p: Pick) => p && byId(p.id)) }
      : EMPTY;
  } catch {
    current = EMPTY;
  }
  return current as Saved;
}

function write(next: Saved) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private windows can refuse storage. The page still works until it is closed.
  }
  listeners.forEach((tell) => tell());
}

function subscribe(tell: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    current = null;
    tell();
  };
  listeners.add(tell);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(tell);
    window.removeEventListener("storage", onStorage);
  };
}

export const useSaved = () => useSyncExternalStore(subscribe, read, () => EMPTY);

/** Today in India as YYYY-MM-DD. Empty on the server, so built pages never go stale. */
export const useToday = () =>
  useSyncExternalStore(
    () => () => {},
    () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }),
    () => "",
  );

export const setProfile = (change: Partial<Profile>) => write({ ...read(), profile: { ...read().profile, ...change } });

export function togglePick(id: string) {
  const { profile, picks } = read();
  write({ profile, picks: picks.some((p) => p.id === id) ? picks.filter((p) => p.id !== id) : [...picks, { id }] });
}

export function changePick(id: string, change: Partial<Pick>) {
  const { profile, picks } = read();
  write({ profile, picks: picks.map((p) => (p.id === id ? { ...p, ...change } : p)) });
}

export const clearAll = () => write(EMPTY);
