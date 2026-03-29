import { useDrag } from '@/hooks/useDrag';

interface DraggablePointProps {
  x: number;
  y: number;
  onDrag: (x: number, y: number) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  onContextMenu?: (e: React.MouseEvent) => void;
  svgRef: React.RefObject<SVGSVGElement | null>;
  variant?: 'default' | 'center' | 'radius';
  label?: string;
}

export function DraggablePoint({
  x, y, onDrag, onDragStart, onDragEnd, onContextMenu, svgRef, variant = 'default', label,
}: DraggablePointProps) {
  const dragHandlers = useDrag({
    onDrag,
    onDragStart,
    onDragEnd,
    containerRef: svgRef,
  });

  const colors = {
    default: { fill: '#3b82f6', stroke: '#ffffff' },
    center: { fill: '#ef4444', stroke: '#ffffff' },
    radius: { fill: '#f59e0b', stroke: '#ffffff' },
  };

  const { fill, stroke } = colors[variant];

  return (
    <g onContextMenu={onContextMenu}>
      {/* Larger invisible hit area */}
      <circle
        cx={x}
        cy={y}
        r={12}
        fill="transparent"
        style={{ touchAction: 'none' }}
        className="cursor-grab active:cursor-grabbing"
        {...dragHandlers}
      />
      {/* Visible point */}
      <circle
        cx={x}
        cy={y}
        r={6}
        fill={fill}
        stroke={stroke}
        strokeWidth={2}
        className="pointer-events-none transition-transform"
      />
      {label && (
        <text
          x={x}
          y={y - 12}
          textAnchor="middle"
          className="pointer-events-none fill-foreground text-[10px]"
        >
          {label}
        </text>
      )}
    </g>
  );
}
