import { useEffect } from 'react';

export function useKeyPress(
  targetKey: string,
  callback: (e: KeyboardEvent) => void,
  modifier?: 'ctrl' | 'meta' | 'any'
) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const keyMatches = event.key.toLowerCase() === targetKey.toLowerCase();
      if (!keyMatches) return;

      if (modifier === 'ctrl' && !(event.ctrlKey || event.metaKey)) return;
      if (modifier === 'meta' && !event.metaKey) return;

      event.preventDefault();
      callback(event);
    };

    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('keydown', handler);
    };
  }, [targetKey, callback, modifier]);
}
