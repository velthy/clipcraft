import { useCallback } from 'react';
import { useStore } from '@/store';
import { percentToPixel, distanceToSegment, projectPointOnSegment } from '@/lib/geometry';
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
  const selectedPointIndex = useStore(s => s.selectedPointIndex);
  const selectPoint = useStore(s => s.selectPoint);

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

  const selectedPx = selectedPointIndex !== null && selectedPointIndex < pxPoints.length
    ? pxPoints[selectedPointIndex]
    : null;
  const canDelete = points.length > 3;

  return (
    <g>
      {/* Invisible full-area rect to deselect on background click */}
      <rect
        x={0} y={0} width={width} height={height}
        fill="transparent"
        onClick={() => selectPoint(null)}
      />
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
          selected={selectedPointIndex === i}
          onDragStart={pushHistory}
          onDrag={(x, y) => updatePoint(i, { x, y })}
          onSelect={() => selectPoint(selectedPointIndex === i ? null : i)}
          onContextMenu={(e) => {
            e.preventDefault();
            if (canDelete) removePoint(i);
          }}
        />
      ))}
      {/* Delete button next to selected point */}
      {selectedPx && canDelete && (() => {
        const dx = selectedPx.x < 20 ? 14 : selectedPx.x > width - 20 ? -14 : 14;
        const dy = selectedPx.y < 20 ? 14 : -14;
        const bx = selectedPx.x + dx;
        const by = selectedPx.y + dy;
        return (
          <g
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              removePoint(selectedPointIndex!);
            }}
          >
            <circle
              cx={bx}
              cy={by}
              r={8}
              fill="#ef4444"
              stroke="#ffffff"
              strokeWidth={1.5}
            />
            <text
              x={bx}
              y={by}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              className="text-[10px] font-bold select-none"
            >
              ×
            </text>
          </g>
        );
      })()}
    </g>
  );
}
