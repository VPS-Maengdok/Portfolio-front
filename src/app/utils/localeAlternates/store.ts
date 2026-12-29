import { useSyncExternalStore } from 'react';

export type LocalePaths = Partial<Record<string, string>>;

const listeners = new Set<() => void>();
let current: LocalePaths | null = null;

const emit = () => listeners.forEach((listener) => listener());

export function setLocalePaths(paths: LocalePaths | null): void {
  current = paths;
  emit();
}

export function clearLocalePaths(paths: LocalePaths): void {
  if (current !== paths) return;
  current = null;
  emit();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function useLocalePaths(): LocalePaths | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}
