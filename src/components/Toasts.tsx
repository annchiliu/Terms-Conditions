import { useEffect, useState } from 'react';
import { TOASTS_BY_LEVEL } from '../story/content';

interface Toast {
  id: number;
  text: string;
}

/** Decorative nagging notifications. They never steal focus and are limited in number. */
export function Toasts({ level, screenKey }: { level: number; screenKey: string }) {
  const [items, setItems] = useState<Toast[]>([]);

  useEffect(() => {
    setItems([]);
    const pool = TOASTS_BY_LEVEL[level] ?? [];
    if (pool.length === 0) return;
    let shown = 0;
    let id = 0;
    const push = () => {
      if (shown >= pool.length + 1) return;
      const text = pool[shown % pool.length];
      shown += 1;
      setItems((prev) => [...prev.slice(-1), { id: id++, text }]);
    };
    const first = setTimeout(push, 2500);
    const timer = setInterval(push, 7000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [level, screenKey]);

  if (items.length === 0) return null;
  return (
    <aside className="toasts" aria-label="CortexOS notifications">
      {items.map((t) => (
        <div key={t.id} className="toast">
          <span>{t.text}</span>
          <button onClick={() => setItems((prev) => prev.filter((x) => x.id !== t.id))} aria-label={`Dismiss notification: ${t.text}`}>
            ×
          </button>
        </div>
      ))}
    </aside>
  );
}
