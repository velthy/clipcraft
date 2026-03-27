import { useCallback, useRef } from 'react';
import { clamp, snapToGrid } from '@/lib/geometry';
import { useStore } from '@/store';

interface UseDragOptions {
  onDrag: (x: number, y: number) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  containerRef: React.RefObject<SVGSVGElement | null>;
  clampToCanvas?: boolean;
}

export function useDrag({ onDrag, onDragStart, onDragEnd, containerRef, clampToCanvas = true }: UseDragOptions) {
  const isDragging = useRef(false);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as Element).setPointerCapture(e.pointerId);
    isDragging.current = true;
    onDragStart?.();
  }, [onDragStart]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    e.preventDefault();

    const svg = containerRef.current;
    const rect = svg.getBoundingClientRect();
    const { canvas } = useStore.getState();

    // The SVG has HANDLE_OVERFLOW padding on each side (14px in viewBox units).
    // We need to map from the full SVG rect to the inner canvas area (0-100%).
    const viewBoxWidth = canvas.width + 28; // width + 2 * HANDLE_OVERFLOW
    const viewBoxHeight = canvas.height + 28;
    const pxPerUnit = rect.width / viewBoxWidth;
    const offsetPx = 14 * pxPerUnit; // padding in screen pixels

    let xPct = ((e.clientX - rect.left - offsetPx) / (rect.width - 2 * offsetPx)) * 100;
    let yPct = ((e.clientY - rect.top - offsetPx) / (rect.height - 2 * offsetPx)) * 100;

    if (clampToCanvas) {
      xPct = clamp(xPct, 0, 100);
      yPct = clamp(yPct, 0, 100);
    }

    if (canvas.snapToGrid) {
      xPct = snapToGrid(xPct, canvas.gridSize);
      yPct = snapToGrid(yPct, canvas.gridSize);
    }

    onDrag(xPct, yPct);
  }, [onDrag, containerRef, clampToCanvas]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    (e.target as Element).releasePointerCapture(e.pointerId);
    isDragging.current = false;
    onDragEnd?.();
  }, [onDragEnd]);

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  };
}
