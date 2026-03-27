import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Grid3x3, Magnet, Undo2, Redo2 } from 'lucide-react';

export function CanvasToolbar() {
  const showGrid = useStore(s => s.canvas.showGrid);
  const snapToGrid = useStore(s => s.canvas.snapToGrid);
  const toggleGrid = useStore(s => s.toggleGrid);
  const toggleSnap = useStore(s => s.toggleSnap);
  const undo = useStore(s => s.undo);
  const redo = useStore(s => s.redo);
  const canUndo = useStore(s => s.history.past.length > 0);
  const canRedo = useStore(s => s.history.future.length > 0);

  return (
    <div className="flex items-center gap-1">
      <Button
        variant={showGrid ? 'outline' : 'ghost'}
        size="icon"
        className={`h-8 w-8 ${showGrid ? 'border-2 border-foreground/40' : ''}`}
        onClick={toggleGrid}
        title="Toggle Grid"
      >
        <Grid3x3 className={`h-4 w-4 ${showGrid ? '' : 'opacity-50'}`} />
      </Button>
      <Button
        variant={snapToGrid ? 'outline' : 'ghost'}
        size="icon"
        className={`h-8 w-8 ${snapToGrid ? 'border-2 border-foreground/40' : ''}`}
        onClick={toggleSnap}
        title="Snap to Grid"
      >
        <Magnet className={`h-4 w-4 ${snapToGrid ? '' : 'opacity-50'}`} />
      </Button>
      <div className="mx-1 h-4 w-px bg-border" />
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={undo}
        disabled={!canUndo}
        title="Undo (Ctrl+Z)"
      >
        <Undo2 className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={redo}
        disabled={!canRedo}
        title="Redo (Ctrl+Shift+Z)"
      >
        <Redo2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
