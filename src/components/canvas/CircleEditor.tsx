import { useStore } from '@/store';
import { percentToPixel } from '@/lib/geometry';
import { DraggablePoint } from './DraggablePoint';

interface CircleEditorProps {
  width: number;
  height: number;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export function CircleEditor({ width, height, svgRef }: CircleEditorProps) {
  const clipPath = useStore(s => s.clipPath);
  const setCenter = useStore(s => s.setCircleCenter);
  const setRadius = useStore(s => s.setCircleRadius);
  const pushHistory = useStore(s => s.pushHistory);

  if (clipPath.type !== 'circle') return null;

  const cx = percentToPixel(clipPath.center.x, width);
  const cy = percentToPixel(clipPath.center.y, height);
  const r = percentToPixel(clipPath.radius, Math.min(width, height));
  const radiusHandleX = cx + r;

  return (
    <g>
      {/* Circle outline */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="#3b82f6"
        strokeWidth={2}
        strokeDasharray="4 4"
        className="pointer-events-none"
      />
      {/* Radius line */}
      <line
        x1={cx} y1={cy} x2={radiusHandleX} y2={cy}
        stroke="#3b82f6"
        strokeWidth={1}
        strokeDasharray="4 4"
        className="pointer-events-none"
      />
      {/* Radius handle */}
      <DraggablePoint
        x={radiusHandleX}
        y={cy}
        svgRef={svgRef}
        variant="radius"
        onDragStart={pushHistory}
        onDrag={(x, _y) => {
          const dist = Math.abs(x - clipPath.center.x);
          setRadius(Math.max(1, dist));
        }}
      />
      {/* Center handle */}
      <DraggablePoint
        x={cx}
        y={cy}
        svgRef={svgRef}
        variant="center"
        onDragStart={pushHistory}
        onDrag={(x, y) => setCenter({ x, y })}
      />
    </g>
  );
}
