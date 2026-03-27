import { useStore } from '@/store';

interface GridOverlayProps {
  width: number;
  height: number;
}

export function GridOverlay({ width, height }: GridOverlayProps) {
  const { showGrid, gridSize } = useStore(s => s.canvas);

  if (!showGrid) return null;

  const lines: React.ReactNode[] = [];
  const step = gridSize; // percentage

  for (let pct = step; pct < 100; pct += step) {
    const x = (pct / 100) * width;
    const y = (pct / 100) * height;
    const isMajor = pct % 25 === 0;
    const opacity = isMajor ? 0.15 : 0.06;

    lines.push(
      <line key={`v${pct}`} x1={x} y1={0} x2={x} y2={height} stroke="currentColor" strokeWidth={1} opacity={opacity} />,
      <line key={`h${pct}`} x1={0} y1={y} x2={width} y2={y} stroke="currentColor" strokeWidth={1} opacity={opacity} />,
    );
  }

  return <g className="text-foreground">{lines}</g>;
}
