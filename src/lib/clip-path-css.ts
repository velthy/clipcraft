import type { ClipPathShape } from '@/types';

export function clipPathToCss(shape: ClipPathShape): string {
  switch (shape.type) {
    case 'polygon':
      return `polygon(${shape.points.map(p => `${round(p.x)}% ${round(p.y)}%`).join(', ')})`;
    case 'circle':
      return `circle(${round(shape.radius)}% at ${round(shape.center.x)}% ${round(shape.center.y)}%)`;
    case 'ellipse':
      return `ellipse(${round(shape.rx)}% ${round(shape.ry)}% at ${round(shape.center.x)}% ${round(shape.center.y)}%)`;
    case 'inset': {
      const br = shape.borderRadius ? ` round ${shape.borderRadius}` : '';
      return `inset(${round(shape.top)}% ${round(shape.right)}% ${round(shape.bottom)}% ${round(shape.left)}%${br})`;
    }
  }
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}
