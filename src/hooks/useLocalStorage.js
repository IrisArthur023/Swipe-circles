import { useCallback, useEffect, useState } from 'react';

function readStoredValue(key, validate) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (validate && !validate(parsed)) {
      window.localStorage.removeItem(key);
      return null;
    }

    return parsed;
  } catch {
    // Remove unreadable or corrupted data so the app can recover cleanly.
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage errors in restricted environments.
    }
    return null;
  }
}

export function useLocalStorage(key, validate) {
  const [value, setValue] = useState(() => readStoredValue(key, validate));

  useEffect(() => {
    try {
      if (value === null || value === undefined) {
        window.localStorage.removeItem(key);
      } else {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      // Ignore quota or private-browsing storage write errors.
    }
  }, [key, value]);

  const clearValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage access errors.
    }
    setValue(null);
  }, [key]);

  return [value, setValue, clearValue];
}
