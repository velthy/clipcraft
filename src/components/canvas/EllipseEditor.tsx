import { useStore } from '@/store';
import { percentToPixel } from '@/lib/geometry';
import { DraggablePoint } from './DraggablePoint';

interface EllipseEditorProps {
  width: number;
  height: number;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export function EllipseEditor({ width, height, svgRef }: EllipseEditorProps) {
  const clipPath = useStore(s => s.clipPath);
  const setCenter = useStore(s => s.setEllipseCenter);
  const setRx = useStore(s => s.setEllipseRx);
  const setRy = useStore(s => s.setEllipseRy);
  const pushHistory = useStore(s => s.pushHistory);

  if (clipPath.type !== 'ellipse') return null;

  const cx = percentToPixel(clipPath.center.x, width);
  const cy = percentToPixel(clipPath.center.y, height);
  const rx = percentToPixel(clipPath.rx, width);
  const ry = percentToPixel(clipPath.ry, height);

  return (
    <g>
      {/* Ellipse outline */}
      <ellipse
        cx={cx} cy={cy} rx={rx} ry={ry}
        fill="none"
        stroke="#3b82f6"
        strokeWidth={2}
        strokeDasharray="4 4"
        className="pointer-events-none"
      />
      {/* Rx line */}
      <line
        x1={cx} y1={cy} x2={cx + rx} y2={cy}
        stroke="#3b82f6" strokeWidth={1} strokeDasharray="4 4"
        className="pointer-events-none"
      />
      {/* Ry line */}
      <line
        x1={cx} y1={cy} x2={cx} y2={cy + ry}
        stroke="#3b82f6" strokeWidth={1} strokeDasharray="4 4"
        className="pointer-events-none"
      />
      {/* Rx handle */}
      <DraggablePoint
        x={cx + rx} y={cy}
        svgRef={svgRef}
        variant="radius"
        onDragStart={pushHistory}
        onDrag={(x, _y) => setRx(Math.max(1, Math.abs(x - clipPath.center.x)))}
      />
      {/* Ry handle */}
      <DraggablePoint
        x={cx} y={cy + ry}
        svgRef={svgRef}
        variant="radius"
        onDragStart={pushHistory}
        onDrag={(_x, y) => setRy(Math.max(1, Math.abs(y - clipPath.center.y)))}
      />
      {/* Center handle */}
      <DraggablePoint
        x={cx} y={cy}
        svgRef={svgRef}
        variant="center"
        onDragStart={pushHistory}
        onDrag={(x, y) => setCenter({ x, y })}
      />
    </g>
  );
}
