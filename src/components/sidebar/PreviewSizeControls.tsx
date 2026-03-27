import { useStore } from '@/store';
import { Input } from '@/components/ui/input';

export function PreviewSizeControls() {
  const { width, height } = useStore(s => s.canvas);
  const setCanvasSize = useStore(s => s.setCanvasSize);

  return (
    <div>
      <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Preview Size</h3>
      <div className="flex gap-2">
        <div className="flex-1">
          <label className="mb-1 block text-xs text-muted-foreground">Width</label>
          <Input
            type="number"
            min={50}
            max={1200}
            value={width}
            onChange={e => setCanvasSize(Number(e.target.value) || 100, height)}
            className="h-8 text-xs"
          />
        </div>
        <div className="flex-1">
          <label className="mb-1 block text-xs text-muted-foreground">Height</label>
          <Input
            type="number"
            min={50}
            max={1200}
            value={height}
            onChange={e => setCanvasSize(width, Number(e.target.value) || 100)}
            className="h-8 text-xs"
          />
        </div>
      </div>
    </div>
  );
}
