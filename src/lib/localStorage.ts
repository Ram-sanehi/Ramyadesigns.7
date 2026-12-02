/**
 * Safe browser storage wrappers with full try/catch error protection
 * and defensive handling for SSR, quota errors, blocked storage,
 * empty strings, and malformed or corrupt JSON payloads.
 */

export function safeGetStorageItem(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(key);
    if (value === null || value.trim() === "") return null;
    return value;
  } catch (err) {
    console.error(`[Storage] Failed to read key "${key}":`, err);
    return null;
  }
}

export function safeSetStorageItem(key: string, value: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (err) {
    console.error(`[Storage] Failed to write key "${key}":`, err);
    return false;
  }
}

export function safeRemoveStorageItem(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (err) {
    console.error(`[Storage] Failed to remove key "${key}":`, err);
    return false;
  }
}

export function safeGetSessionItem(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.sessionStorage.getItem(key);
    if (value === null || value.trim() === "") return null;
    return value;
  } catch (err) {
    console.error(`[SessionStorage] Failed to read key "${key}":`, err);
    return null;
  }
}

export function safeSetSessionItem(key: string, value: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.setItem(key, value);
    return true;
  } catch (err) {
    console.error(`[SessionStorage] Failed to write key "${key}":`, err);
    return false;
  }
}

export function safeRemoveSessionItem(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.removeItem(key);
    return true;
  } catch (err) {
    console.error(`[SessionStorage] Failed to remove key "${key}":`, err);
    return false;
  }
}

export function safeParseJSON<T>(
  raw: string | null | undefined,
  fallback: T,
  validate?: (value: unknown) => value is T
): T {
  if (!raw || raw.trim() === "") return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || parsed === undefined) return fallback;
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch (err) {
    console.warn("[Storage] Ignoring corrupt JSON value:", err);
    return fallback;
  }
}

export function safeGetStorageJSON<T>(
  key: string,
  fallback: T,
  validate?: (value: unknown) => value is T
): T {
  const raw = safeGetStorageItem(key);
  return safeParseJSON(raw, fallback, validate);
}

export function safeSetStorageJSON(key: string, value: unknown): boolean {
  try {
    const serialized = JSON.stringify(value);
    return safeSetStorageItem(key, serialized);
  } catch (err) {
    console.error(`[Storage] Failed to serialize value for key "${key}":`, err);
    return false;
  }
}

export function safeGetStorageArray<T>(
  key: string,
  sanitizeItem?: (item: unknown) => T | null
): T[] {
  const parsed = safeGetStorageJSON<unknown[]>(
    key,
    [],
    (val): val is unknown[] => Array.isArray(val)
  );
  if (!sanitizeItem) {
    return parsed as T[];
  }
  const result: T[] = [];
  for (const entry of parsed) {
    try {
      const sanitized = sanitizeItem(entry);
      if (sanitized !== null) {
        result.push(sanitized);
      }
    } catch {
      // Skip malformed entry
    }
  }
  return result;
}
