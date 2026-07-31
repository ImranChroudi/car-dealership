"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import type { Vehicle } from "@/data/vehicles";
import { getVehicle } from "@/data/vehicles";

const MAX_COMPARE = 3;
const KEY = "aurum-compare";

let storeSlugs: string[] = [];
const listeners = new Set<() => void>();

function readStoredSlugs(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return storeSlugs;
}

function getServerSnapshot() {
  return [];
}

function emit() {
  listeners.forEach((listener) => listener());
}

type CompareContextValue = {
  slugs: string[];
  vehicles: Vehicle[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
  clear: () => void;
};

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const slugs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    storeSlugs = readStoredSlugs();
    emit();
  }, []);

  const toggle = useCallback((slug: string) => {
    const next = storeSlugs.includes(slug)
      ? storeSlugs.filter((s) => s !== slug)
      : storeSlugs.length >= MAX_COMPARE
        ? [...storeSlugs.slice(1), slug]
        : [...storeSlugs, slug];
    storeSlugs = next;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    emit();
  }, []);

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const clear = useCallback(() => {
    storeSlugs = [];
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    emit();
  }, []);

  const vehicles = slugs
    .map(getVehicle)
    .filter((v): v is Vehicle => Boolean(v));

  return (
    <CompareContext.Provider value={{ slugs, vehicles, toggle, has, clear }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
