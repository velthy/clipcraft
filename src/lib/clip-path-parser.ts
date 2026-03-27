import type { ClipPathShape } from '@/types';

export function parseCssClipPath(css: string): ClipPathShape | null {
  const trimmed = css.trim();

  const polygonMatch = trimmed.match(/^polygon\((.+)\)$/i);
  if (polygonMatch) return parsePolygon(polygonMatch[1]);

  const circleMatch = trimmed.match(/^circle\((.+)\)$/i);
  if (circleMatch) return parseCircle(circleMatch[1]);

  const ellipseMatch = trimmed.match(/^ellipse\((.+)\)$/i);
  if (ellipseMatch) return parseEllipse(ellipseMatch[1]);

  const insetMatch = trimmed.match(/^inset\((.+)\)$/i);
  if (insetMatch) return parseInset(insetMatch[1]);

  return null;
}

function parsePolygon(inner: string): ClipPathShape | null {
  const parts = inner.split(',').map(s => s.trim());
  const points = parts.map(part => {
    const [xStr, yStr] = part.split(/\s+/);
    const x = parsePercent(xStr);
    const y = parsePercent(yStr);
    if (x === null || y === null) return null;
    return { x, y };
  });

  if (points.some(p => p === null) || points.length < 3) return null;
  return { type: 'polygon', points: points as { x: number; y: number }[] };
}

function parseCircle(inner: string): ClipPathShape | null {
  // circle(50% at 50% 50%)
  const match = inner.match(/^([\d.]+)%\s+at\s+([\d.]+)%\s+([\d.]+)%$/i);
  if (!match) {
    // circle(50%) - no position
    const simpleMatch = inner.match(/^([\d.]+)%$/i);
    if (simpleMatch) {
      return { type: 'circle', radius: parseFloat(simpleMatch[1]), center: { x: 50, y: 50 } };
    }
    return null;
  }
  return {
    type: 'circle',
    radius: parseFloat(match[1]),
    center: { x: parseFloat(match[2]), y: parseFloat(match[3]) },
  };
}

function parseEllipse(inner: string): ClipPathShape | null {
  // ellipse(40% 25% at 50% 50%)
  const match = inner.match(/^([\d.]+)%\s+([\d.]+)%\s+at\s+([\d.]+)%\s+([\d.]+)%$/i);
  if (!match) {
    const simpleMatch = inner.match(/^([\d.]+)%\s+([\d.]+)%$/i);
    if (simpleMatch) {
      return { type: 'ellipse', rx: parseFloat(simpleMatch[1]), ry: parseFloat(simpleMatch[2]), center: { x: 50, y: 50 } };
    }
    return null;
  }
  return {
    type: 'ellipse',
    rx: parseFloat(match[1]),
    ry: parseFloat(match[2]),
    center: { x: parseFloat(match[3]), y: parseFloat(match[4]) },
  };
}

function parseInset(inner: string): ClipPathShape | null {
  // inset(10% 10% 10% 10% round 5px)
  const roundMatch = inner.match(/^(.+?)\s+round\s+(.+)$/i);
  const valuesStr = roundMatch ? roundMatch[1] : inner;
  const borderRadius = roundMatch ? roundMatch[2].trim() : '';

  const values = valuesStr.trim().split(/\s+/).map(parsePercent);
  if (values.some(v => v === null)) return null;

  const nums = values as number[];
  let top: number, right: number, bottom: number, left: number;

  if (nums.length === 1) {
    top = right = bottom = left = nums[0];
  } else if (nums.length === 2) {
    top = bottom = nums[0];
    right = left = nums[1];
  } else if (nums.length === 3) {
    top = nums[0];
    right = left = nums[1];
    bottom = nums[2];
  } else if (nums.length === 4) {
    top = nums[0];
    right = nums[1];
    bottom = nums[2];
    left = nums[3];
  } else {
    return null;
  }

  return { type: 'inset', top, right, bottom, left, borderRadius };
}

function parsePercent(s: string): number | null {
  const match = s.trim().match(/^([\d.]+)%?$/);
  if (!match) return null;
  return parseFloat(match[1]);
}
