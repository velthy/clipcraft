import type { Point } from '@/types';

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function snapToGrid(value: number, gridSize: number): number {
  return Math.round(value / gridSize) * gridSize;
}

export function pixelToPercent(px: number, totalPx: number): number {
  return (px / totalPx) * 100;
}

export function percentToPixel(pct: number, totalPx: number): number {
  return (pct / 100) * totalPx;
}

export function distanceBetween(a: Point, b: Point): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

export function projectPointOnSegment(
  point: Point,
  segStart: Point,
  segEnd: Point
): { point: Point; t: number } {
  const dx = segEnd.x - segStart.x;
  const dy = segEnd.y - segStart.y;
  const lenSq = dx * dx + dy * dy;

  if (lenSq === 0) return { point: { ...segStart }, t: 0 };

  let t = ((point.x - segStart.x) * dx + (point.y - segStart.y) * dy) / lenSq;
  t = clamp(t, 0, 1);

  return {
    point: { x: segStart.x + t * dx, y: segStart.y + t * dy },
    t,
  };
}

export function distanceToSegment(point: Point, segStart: Point, segEnd: Point): number {
  const proj = projectPointOnSegment(point, segStart, segEnd);
  return distanceBetween(point, proj.point);
}
