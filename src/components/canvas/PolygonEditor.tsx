import { useCallback } from 'react';
import { useStore } from '@/store';
import { percentToPixel, pixelToPercent, distanceToSegment, projectPointOnSegment } from '@/lib/geometry';
import { DraggablePoint } from './DraggablePoint';

interface PolygonEditorProps {
  width: number;
  height: number;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export function PolygonEditor({ width, height, svgRef }: PolygonEditorProps) {
  const clipPath = useStore(s => s.clipPath);
  const updatePoint = useStore(s => s.updatePolygonPoint);
  const addPoint = useStore(s => s.addPolygonPoint);
  const removePoint = useStore(s => s.removePolygonPoint);
  const pushHistory = useStore(s => s.pushHistory);

  if (clipPath.type !== 'polygon') return null;

  const { points } = clipPath;
  const pxPoints = points.map(p => ({
    x: percentToPixel(p.x, width),
    y: percentToPixel(p.y, height),
  }));

  const pathD = pxPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  const handleEdgeClick = useCallback((e: React.MouseEvent<SVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    // Account for the HANDLE_OVERFLOW padding (14px) in the SVG viewBox
    const viewBoxW = width + 28;
    const pxPerUnit = rect.width / viewBoxW;
    const offsetPx = 14 * pxPerUnit;
    const innerW = rect.width - 2 * offsetPx;
    const innerH = rect.height - 2 * offsetPx;
    const clickPct = {
      x: ((e.clientX - rect.left - offsetPx) / innerW) * 100,
      y: ((e.clientY - rect.top - offsetPx) / innerH) * 100,
    };

    let minDist = Infinity;
    let insertIdx = 0;
    let projectedPoint = clickPct;

    for (let i = 0; i < points.length; i++) {
      const next = (i + 1) % points.length;
      const dist = distanceToSegment(clickPct, points[i], points[next]);
      if (dist < minDist) {
        minDist = dist;
        insertIdx = next;
        projectedPoint = projectPointOnSegment(clickPct, points[i], points[next]).point;
      }
    }

    if (minDist < 8) {
      addPoint(insertIdx, projectedPoint);
    }
  }, [points, width, height, svgRef, addPoint]);

  return (
    <g>
      {/* Edge lines — clickable for adding points */}
      <path
        d={pathD}
        fill="none"
        stroke="#3b82f6"
        strokeWidth={2}
        strokeDasharray="4 4"
        className="pointer-events-none"
      />
      {/* Invisible thicker path for click target */}
      <path
        d={pathD}
        fill="none"
        stroke="transparent"
        strokeWidth={16}
        className="cursor-crosshair"
        onClick={handleEdgeClick}
      />
      {/* Draggable points */}
      {pxPoints.map((p, i) => (
        <DraggablePoint
          key={i}
          x={p.x}
          y={p.y}
          svgRef={svgRef}
          onDragStart={pushHistory}
          onDrag={(x, y) => updatePoint(i, { x, y })}
          onContextMenu={(e) => {
            e.preventDefault();
            removePoint(i);
          }}
        />
      ))}
    </g>
  );
}
