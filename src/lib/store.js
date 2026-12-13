import { useCallback, useEffect, useState } from "react";

// Small localStorage-backed state hook. One JSON value per key.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked. The app still works, just without saving.
    }
  }, [key, value]);

  return [value, setValue];
}

// Lab progress: a set of lab slugs that were opened or finished.
export function useProgress() {
  const [seen, setSeen] = useStored("stacks.seen", []);
  const [done, setDone] = useStored("stacks.done", []);

  const markSeen = useCallback(
    (slug) => setSeen((list) => (list.includes(slug) ? list : [...list, slug])),
    [setSeen],
  );

  const toggleDone = useCallback(
    (slug) =>
      setDone((list) =>
        list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug],
      ),
    [setDone],
  );

  const isDone = useCallback((slug) => done.includes(slug), [done]);

  return { seen, done, markSeen, toggleDone, isDone };
}
