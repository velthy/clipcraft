import { useStore } from '@/store';
import { percentToPixel } from '@/lib/geometry';
import { DraggablePoint } from './DraggablePoint';

interface InsetEditorProps {
  width: number;
  height: number;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export function InsetEditor({ width, height, svgRef }: InsetEditorProps) {
  const clipPath = useStore(s => s.clipPath);
  const setInset = useStore(s => s.setInsetValue);
  const pushHistory = useStore(s => s.pushHistory);

  if (clipPath.type !== 'inset') return null;

  const top = percentToPixel(clipPath.top, height);
  const right = percentToPixel(clipPath.right, width);
  const bottom = percentToPixel(clipPath.bottom, height);
  const left = percentToPixel(clipPath.left, width);

  const rectX = left;
  const rectY = top;
  const rectW = width - left - right;
  const rectH = height - top - bottom;

  return (
    <g>
      {/* Inset rectangle outline */}
      <rect
        x={rectX} y={rectY} width={Math.max(0, rectW)} height={Math.max(0, rectH)}
        fill="none"
        stroke="#3b82f6"
        strokeWidth={2}
        strokeDasharray="4 4"
        className="pointer-events-none"
      />
      {/* Top handle */}
      <DraggablePoint
        x={width / 2} y={top}
        svgRef={svgRef}
        onDragStart={pushHistory}
        onDrag={(_x, y) => setInset('top', Math.max(0, Math.min(y, 100 - clipPath.bottom)))}
      />
      {/* Bottom handle */}
      <DraggablePoint
        x={width / 2} y={height - bottom}
        svgRef={svgRef}
        onDragStart={pushHistory}
        onDrag={(_x, y) => setInset('bottom', Math.max(0, Math.min(100 - y, 100 - clipPath.top)))}
      />
      {/* Left handle */}
      <DraggablePoint
        x={left} y={height / 2}
        svgRef={svgRef}
        onDragStart={pushHistory}
        onDrag={(x, _y) => setInset('left', Math.max(0, Math.min(x, 100 - clipPath.right)))}
      />
      {/* Right handle */}
      <DraggablePoint
        x={width - right} y={height / 2}
        svgRef={svgRef}
        onDragStart={pushHistory}
        onDrag={(x, _y) => setInset('right', Math.max(0, Math.min(100 - x, 100 - clipPath.left)))}
      />
    </g>
  );
}
