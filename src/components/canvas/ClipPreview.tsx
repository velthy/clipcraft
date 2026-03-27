import { useStore } from '@/store';
import { clipPathToCss } from '@/lib/clip-path-css';

interface ClipPreviewProps {
  width: number;
  height: number;
}

export function ClipPreview({ width, height }: ClipPreviewProps) {
  const clipPath = useStore(s => s.clipPath);
  const { visibleColor, clippedColor, imageDataUrl } = useStore(s => s.background);
  const cssValue = clipPathToCss(clipPath);

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ width, height }}
    >
      {/* Clipped (outside) area — defaults to muted background */}
      <div
        className={`absolute inset-0 ${!clippedColor ? 'bg-muted-foreground/20' : ''}`}
        style={clippedColor ? { backgroundColor: clippedColor } : undefined}
      />
      {/* Visible (inside) area with clip-path — defaults to foreground color */}
      <div
        className={`absolute inset-0 transition-[clip-path] duration-300 ease-out ${!visibleColor && !imageDataUrl ? 'bg-foreground' : ''}`}
        style={{
          clipPath: cssValue,
          backgroundColor: imageDataUrl ? undefined : (visibleColor || undefined),
          backgroundImage: imageDataUrl ? `url(${imageDataUrl})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
    </div>
  );
}
