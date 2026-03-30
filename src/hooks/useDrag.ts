import { useCallback, useRef } from 'react';
import { clamp, snapToGrid } from '@/lib/geometry';
import { useStore } from '@/store';

interface UseDragOptions {
  onDrag: (x: number, y: number) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  onClickWithoutDrag?: () => void;
  containerRef: React.RefObject<SVGSVGElement | null>;
  clampToCanvas?: boolean;
}

export function useDrag({ onDrag, onDragStart, onDragEnd, onClickWithoutDrag, containerRef, clampToCanvas = true }: UseDragOptions) {
  const isDragging = useRef(false);
  const hasMoved = useRef(false);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as Element).setPointerCapture(e.pointerId);
    isDragging.current = true;
    hasMoved.current = false;
    // Prevent page scroll on mobile while dragging
    document.body.style.overflow = 'hidden';
    onDragStart?.();
  }, [onDragStart]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    e.preventDefault();
    hasMoved.current = true;

    const svg = containerRef.current;
    const rect = svg.getBoundingClientRect();
    const { canvas } = useStore.getState();

    // The SVG has HANDLE_OVERFLOW padding on each side (14px in viewBox units).
    // We need to map from the full SVG rect to the inner canvas area (0-100%).
    const viewBoxWidth = canvas.width + 28; // width + 2 * HANDLE_OVERFLOW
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
    // Restore page scroll
    document.body.style.overflow = '';
    if (!hasMoved.current) {
      onClickWithoutDrag?.();
    }
    onDragEnd?.();
  }, [onDragEnd, onClickWithoutDrag]);

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  };
}
