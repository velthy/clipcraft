import type { Preset } from '@/types';

export const presets: Preset[] = [
  {
    id: 'triangle',
    name: 'Triangle',
    shape: { type: 'polygon', points: [{ x: 50, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }] },
  },
  {
    id: 'trapezoid',
    name: 'Trapezoid',
    shape: { type: 'polygon', points: [{ x: 20, y: 0 }, { x: 80, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }] },
  },
  {
    id: 'parallelogram',
    name: 'Parallelogram',
    shape: { type: 'polygon', points: [{ x: 25, y: 0 }, { x: 100, y: 0 }, { x: 75, y: 100 }, { x: 0, y: 100 }] },
  },
  {
    id: 'rhombus',
    name: 'Rhombus',
    shape: { type: 'polygon', points: [{ x: 50, y: 0 }, { x: 100, y: 50 }, { x: 50, y: 100 }, { x: 0, y: 50 }] },
  },
  {
    id: 'pentagon',
    name: 'Pentagon',
    shape: { type: 'polygon', points: [{ x: 50, y: 0 }, { x: 100, y: 38 }, { x: 82, y: 100 }, { x: 18, y: 100 }, { x: 0, y: 38 }] },
  },
  {
    id: 'hexagon',
    name: 'Hexagon',
    shape: { type: 'polygon', points: [{ x: 25, y: 0 }, { x: 75, y: 0 }, { x: 100, y: 50 }, { x: 75, y: 100 }, { x: 25, y: 100 }, { x: 0, y: 50 }] },
  },
  {
    id: 'octagon',
    name: 'Octagon',
    shape: { type: 'polygon', points: [{ x: 30, y: 0 }, { x: 70, y: 0 }, { x: 100, y: 30 }, { x: 100, y: 70 }, { x: 70, y: 100 }, { x: 30, y: 100 }, { x: 0, y: 70 }, { x: 0, y: 30 }] },
  },
  {
    id: 'star',
    name: 'Star',
    shape: { type: 'polygon', points: [{ x: 50, y: 0 }, { x: 61, y: 35 }, { x: 98, y: 35 }, { x: 68, y: 57 }, { x: 79, y: 91 }, { x: 50, y: 70 }, { x: 21, y: 91 }, { x: 32, y: 57 }, { x: 2, y: 35 }, { x: 39, y: 35 }] },
  },
  {
    id: 'cross',
    name: 'Cross',
    shape: { type: 'polygon', points: [{ x: 33, y: 0 }, { x: 67, y: 0 }, { x: 67, y: 33 }, { x: 100, y: 33 }, { x: 100, y: 67 }, { x: 67, y: 67 }, { x: 67, y: 100 }, { x: 33, y: 100 }, { x: 33, y: 67 }, { x: 0, y: 67 }, { x: 0, y: 33 }, { x: 33, y: 33 }] },
  },
  {
    id: 'arrow-right',
    name: 'Arrow Right',
    shape: { type: 'polygon', points: [{ x: 0, y: 20 }, { x: 60, y: 20 }, { x: 60, y: 0 }, { x: 100, y: 50 }, { x: 60, y: 100 }, { x: 60, y: 80 }, { x: 0, y: 80 }] },
  },
  {
    id: 'circle',
    name: 'Circle',
    shape: { type: 'circle', center: { x: 50, y: 50 }, radius: 50 },
  },
  {
    id: 'ellipse',
    name: 'Ellipse',
    shape: { type: 'ellipse', center: { x: 50, y: 50 }, rx: 50, ry: 35 },
  },
  {
    id: 'inset-rectangle',
    name: 'Rectangle',
    shape: { type: 'inset', top: 5, right: 5, bottom: 5, left: 5, borderRadius: '' },
  },
  {
    id: 'inset-rounded',
    name: 'Rounded',
    shape: { type: 'inset', top: 5, right: 5, bottom: 5, left: 5, borderRadius: '10px' },
  },
  {
    id: 'custom',
    name: 'Custom',
    shape: { type: 'polygon', points: [{ x: 45, y: 40 }, { x: 55, y: 40 }, { x: 50, y: 55 }] },
  },
];
