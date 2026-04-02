import {useMemo, useRef} from 'react';

/**
 * Simple MVVM helper hook: keeps a stable ViewModel instance per View.
 */
export default function useViewModel<T>(factory: () => T): T {
  const ref = useRef<T | null>(null);
  if (!ref.current) {
    ref.current = factory();
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => ref.current as T, []);
}
