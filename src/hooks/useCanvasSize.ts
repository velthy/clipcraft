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
      const { width, height } = entry.contentRect;
      // Leave space for code output (~100px) and padding
      const size = Math.min(width - 48, height - 140, 500);
      if (size > 0) setCanvasSize(size, size);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [setCanvasSize]);

  return containerRef;
}
