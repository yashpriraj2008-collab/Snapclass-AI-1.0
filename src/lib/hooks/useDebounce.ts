"use client";

import { useEffect, useState } from "react";

/**
 * Debounce any fast-changing value (search input, slider, etc.)
 * Prevents expensive re-renders / API calls on every keystroke.
 *
 * @example
 * const [query, setQuery] = useState("");
 * const debounced = useDebounce(query, 250);
 * useEffect(() => { if (debounced) searchAPI(debounced) }, [debounced]);
 */
export function useDebounce<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
