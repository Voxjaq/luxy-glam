import { useCallback, useEffect, useState } from 'react';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: boolean;
}

/** Loads data when the component appears. `load` must be a stable function. */
export function useAsync<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({ data: null, loading: true, error: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setState({ data, loading: false, error: false });
      },
      () => {
        if (!controller.signal.aborted) {
          setState((prev) => ({ data: prev.data, loading: false, error: true }));
        }
      }
    );
    return () => controller.abort();
  }, [load, attempt]);

  const reload = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: false }));
    setAttempt((n) => n + 1);
  }, []);

  return { ...state, reload };
}
