import { useRef } from 'react';
import { useStore } from '@/store';
import { ClipPreview } from './ClipPreview';
import { GridOverlay } from './GridOverlay';
import { PolygonEditor } from './PolygonEditor';
import { CircleEditor } from './CircleEditor';
import { EllipseEditor } from './EllipseEditor';
import { InsetEditor } from './InsetEditor';

const HANDLE_OVERFLOW = 14; // px padding so edge handles aren't clipped

export function EditorCanvas() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { width, height } = useStore(s => s.canvas);
  const shapeType = useStore(s => s.clipPath.type);

  const p = HANDLE_OVERFLOW;

  return (
    <div
      className="relative mx-auto select-none"
      style={{ width: width + p * 2, height: height + p * 2 }}
    >
      {/* Preview sits inside the padding box */}
      <div className="absolute overflow-hidden rounded-sm border border-border" style={{ top: p, left: p, width, height }}>
        <ClipPreview width={width} height={height} />
      </div>
      {/* SVG covers the full padded area so handles at edges are visible */}
      <svg
        ref={svgRef}
        viewBox={`${-p} ${-p} ${width + p * 2} ${height + p * 2}`}
        className="absolute inset-0"
        style={{ width: width + p * 2, height: height + p * 2 }}
      >
        <GridOverlay width={width} height={height} />
        {shapeType === 'polygon' && <PolygonEditor width={width} height={height} svgRef={svgRef} />}
        {shapeType === 'circle' && <CircleEditor width={width} height={height} svgRef={svgRef} />}
        {shapeType === 'ellipse' && <EllipseEditor width={width} height={height} svgRef={svgRef} />}
        {shapeType === 'inset' && <InsetEditor width={width} height={height} svgRef={svgRef} />}
      </svg>
    </div>
  );
}
