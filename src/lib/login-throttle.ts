/**
 * Minimal in-memory login throttle: N failures per key inside a sliding window.
 * It is per server instance (serverless instances do not share memory), so it
 * slows down brute force rather than guaranteeing a global limit; a shared
 * store such as Redis would be needed for a hard limit.
 */
const failures = new Map<string, number[]>();

export const LOGIN_MAX_FAILURES = 5;
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;

function recent(key: string, now: number): number[] {
  const list = (failures.get(key) ?? []).filter((t) => now - t < LOGIN_WINDOW_MS);
  if (list.length) failures.set(key, list);
  else failures.delete(key);
  return list;
}

export function isLoginBlocked(key: string, now = Date.now()): boolean {
  return recent(key, now).length >= LOGIN_MAX_FAILURES;
}

export function recordLoginFailure(key: string, now = Date.now()): void {
  const list = recent(key, now);
  list.push(now);
  failures.set(key, list);
}

export function resetLoginFailures(key: string): void {
  failures.delete(key);
}
