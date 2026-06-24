import { useEffect, useState } from "react";

/**
 * Returns a value only after it has remained stable for the given delay.
 *
 * @param value Value to debounce.
 * @param delay Delay in milliseconds before propagating the value.
 * @returns The latest debounced value.
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [value, delay]);

  return debouncedValue;
}