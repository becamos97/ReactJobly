import { useEffect, useState } from "react";

/** Store a value in localStorage by key and keep React state in sync */
export default function useLocalStorage(key, initialValue = null) {
  const [state, setState] = useState(() => {
    const stored = window.localStorage.getItem(key);
    try {
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    if (state === null || state === undefined) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(state));
    }
  }, [key, state]);

  return [state, setState];
}