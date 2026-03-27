import { useEffect, useRef } from 'react';
import { useStore } from '@/store';

export function useCanvasSize() {
  const containerRef = useRef<HTMLDivElement>(null);
  const setCanvasSize = useStore(s => s.setCanvasSize);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(entries => {
      const entry = entries[0];
      if (!entry) return;
      const { width } = entry.contentRect;
      const isMobile = width < 768;
      const size = isMobile
        ? Math.min(width - 32, 350)
        : Math.min(width - 48, 500);
      if (size > 0) setCanvasSize(size, size);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [setCanvasSize]);

  return containerRef;
}
