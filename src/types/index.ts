export interface Point {
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
}

export interface PolygonShape {
  type: 'polygon';
  points: Point[];
}

export interface CircleShape {
  type: 'circle';
  center: Point;
  radius: number; // percentage
}

export interface EllipseShape {
  type: 'ellipse';
  center: Point;
  rx: number; // percentage
  ry: number; // percentage
}

export interface InsetShape {
  type: 'inset';
  top: number;
  right: number;
  bottom: number;
  left: number;
  borderRadius: string;
}

export type ClipPathShape = PolygonShape | CircleShape | EllipseShape | InsetShape;
export type ClipPathType = ClipPathShape['type'];

export interface Preset {
  id: string;
  name: string;
  shape: ClipPathShape;
}
