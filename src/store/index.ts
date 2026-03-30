import { create } from 'zustand';
import type { ClipPathShape, ClipPathType, Point } from '@/types';
import { presets } from '@/lib/presets';

interface CanvasState {
  width: number;
  height: number;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
}

interface BackgroundState {
  visibleColor: string;
  clippedColor: string;
  imageDataUrl: string | null;
}

interface AppState {
  clipPath: ClipPathShape;
  canvas: CanvasState;
  background: BackgroundState;
  history: { past: ClipPathShape[]; future: ClipPathShape[] };
  activePresetId: string | null;
  selectedPointIndex: number | null;

  // Actions
  setClipPath: (shape: ClipPathShape) => void;
  setClipPathType: (type: ClipPathType) => void;
  applyPreset: (presetId: string) => void;

  // Polygon actions
  updatePolygonPoint: (index: number, point: Point) => void;
  addPolygonPoint: (index: number, point: Point) => void;
  removePolygonPoint: (index: number) => void;
  selectPoint: (index: number | null) => void;

  // Circle actions
  setCircleCenter: (center: Point) => void;
  setCircleRadius: (radius: number) => void;

  // Ellipse actions
  setEllipseCenter: (center: Point) => void;
  setEllipseRx: (rx: number) => void;
  setEllipseRy: (ry: number) => void;

  // Inset actions
  setInsetValue: (side: 'top' | 'right' | 'bottom' | 'left', value: number) => void;
  setInsetBorderRadius: (borderRadius: string) => void;

  // Canvas actions
  setCanvasSize: (width: number, height: number) => void;
  toggleGrid: () => void;
  toggleSnap: () => void;

  // Background actions
  setVisibleColor: (color: string) => void;
  setClippedColor: (color: string) => void;
  setImageDataUrl: (url: string | null) => void;

  // History
  pushHistory: () => void;
  undo: () => void;
  redo: () => void;
}

const defaultPreset = presets.find(p => p.id === 'trapezoid')!;

export const useStore = create<AppState>((set, get) => ({
  clipPath: structuredClone(defaultPreset.shape),
  canvas: { width: 400, height: 400, showGrid: true, snapToGrid: false, gridSize: 5 },
  background: { visibleColor: '', clippedColor: '', imageDataUrl: null },
  history: { past: [], future: [] },
  activePresetId: defaultPreset.id,
  selectedPointIndex: null,

  setClipPath: (shape) => {
    get().pushHistory();
    set({ clipPath: shape, activePresetId: null, selectedPointIndex: null });
  },

  setClipPathType: (type) => {
    get().pushHistory();
    const defaults: Record<ClipPathType, ClipPathShape> = {
      polygon: { type: 'polygon', points: [{ x: 50, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }] },
      circle: { type: 'circle', center: { x: 50, y: 50 }, radius: 40 },
      ellipse: { type: 'ellipse', center: { x: 50, y: 50 }, rx: 40, ry: 25 },
      inset: { type: 'inset', top: 10, right: 10, bottom: 10, left: 10, borderRadius: '' },
    };
    set({ clipPath: defaults[type], activePresetId: null, selectedPointIndex: null });
  },

  applyPreset: (presetId) => {
    const preset = presets.find(p => p.id === presetId);
    if (!preset) return;
    get().pushHistory();
    set({ clipPath: structuredClone(preset.shape), activePresetId: presetId, selectedPointIndex: null });
  },

  updatePolygonPoint: (index, point) => {
    const { clipPath } = get();
    if (clipPath.type !== 'polygon') return;
    const points = [...clipPath.points];
    points[index] = point;
    set({ clipPath: { ...clipPath, points }, activePresetId: null, selectedPointIndex: null });
  },

  addPolygonPoint: (index, point) => {
    const { clipPath } = get();
    if (clipPath.type !== 'polygon') return;
    get().pushHistory();
    const points = [...clipPath.points];
    points.splice(index, 0, point);
    set({ clipPath: { ...clipPath, points }, activePresetId: null, selectedPointIndex: null });
  },

  removePolygonPoint: (index) => {
    const { clipPath } = get();
    if (clipPath.type !== 'polygon' || clipPath.points.length <= 3) return;
    get().pushHistory();
    const points = clipPath.points.filter((_, i) => i !== index);
    set({ clipPath: { ...clipPath, points }, activePresetId: null, selectedPointIndex: null });
  },

  selectPoint: (index) => set({ selectedPointIndex: index }),

  setCircleCenter: (center) => {
    const { clipPath } = get();
    if (clipPath.type !== 'circle') return;
    set({ clipPath: { ...clipPath, center }, activePresetId: null });
  },

  setCircleRadius: (radius) => {
    const { clipPath } = get();
    if (clipPath.type !== 'circle') return;
    set({ clipPath: { ...clipPath, radius }, activePresetId: null });
  },

  setEllipseCenter: (center) => {
    const { clipPath } = get();
    if (clipPath.type !== 'ellipse') return;
    set({ clipPath: { ...clipPath, center }, activePresetId: null });
  },

  setEllipseRx: (rx) => {
    const { clipPath } = get();
    if (clipPath.type !== 'ellipse') return;
    set({ clipPath: { ...clipPath, rx }, activePresetId: null });
  },

  setEllipseRy: (ry) => {
    const { clipPath } = get();
    if (clipPath.type !== 'ellipse') return;
    set({ clipPath: { ...clipPath, ry }, activePresetId: null });
  },

  setInsetValue: (side, value) => {
    const { clipPath } = get();
    if (clipPath.type !== 'inset') return;
    set({ clipPath: { ...clipPath, [side]: value }, activePresetId: null });
  },

  setInsetBorderRadius: (borderRadius) => {
    const { clipPath } = get();
    if (clipPath.type !== 'inset') return;
    set({ clipPath: { ...clipPath, borderRadius }, activePresetId: null });
  },

  setCanvasSize: (width, height) => set(s => ({ canvas: { ...s.canvas, width, height } })),
  toggleGrid: () => set(s => ({ canvas: { ...s.canvas, showGrid: !s.canvas.showGrid } })),
  toggleSnap: () => set(s => ({ canvas: { ...s.canvas, snapToGrid: !s.canvas.snapToGrid } })),

  setVisibleColor: (color) => set(s => ({ background: { ...s.background, visibleColor: color } })),
  setClippedColor: (color) => set(s => ({ background: { ...s.background, clippedColor: color } })),
  setImageDataUrl: (url) => set(s => ({ background: { ...s.background, imageDataUrl: url } })),

  pushHistory: () => {
    const { clipPath, history } = get();
    set({
      history: {
        past: [...history.past.slice(-49), structuredClone(clipPath)],
        future: [],
      },
    });
  },

  undo: () => {
    const { history } = get();
    if (history.past.length === 0) return;
    const prev = history.past[history.past.length - 1];
    set(s => ({
      clipPath: prev,
      activePresetId: null,
      history: {
        past: history.past.slice(0, -1),
        future: [structuredClone(s.clipPath), ...history.future],
      },
    }));
  },

  redo: () => {
    const { history } = get();
    if (history.future.length === 0) return;
    const next = history.future[0];
    set(s => ({
      clipPath: next,
      activePresetId: null,
      history: {
        past: [...history.past, structuredClone(s.clipPath)],
        future: history.future.slice(1),
      },
    }));
  },
}));
