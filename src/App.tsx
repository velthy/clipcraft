import { useEffect } from 'react';
import { useCanvasSize } from '@/hooks/useCanvasSize';
import { useStore } from '@/store';
import { EditorCanvas } from '@/components/canvas/EditorCanvas';
import { CodeOutput } from '@/components/code/CodeOutput';
import { ClipPathTypeSelector } from '@/components/sidebar/ClipPathTypeSelector';
import { ShapePresets } from '@/components/sidebar/ShapePresets';
import { PreviewSizeControls } from '@/components/sidebar/PreviewSizeControls';
import { BackgroundControls } from '@/components/sidebar/BackgroundControls';
import { InsetControls } from '@/components/sidebar/InsetControls';
import { CanvasToolbar } from '@/components/sidebar/CanvasToolbar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Separator } from '@/components/ui/separator';
import { Scissors } from 'lucide-react';

function App() {
  const containerRef = useCanvasSize();
  const undo = useStore(s => s.undo);
  const redo = useStore(s => s.redo);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border px-4 py-3 lg:px-6">
        <div className="flex items-center gap-2">
          <Scissors className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold tracking-tight">Clipcraft</h1>
        </div>
        <div className="flex items-center gap-2">
          <CanvasToolbar />
          <div className="h-4 w-px bg-border" />
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
        {/* Editor Panel */}
        <div
          ref={containerRef}
          className="flex shrink-0 flex-col items-center p-4 lg:flex-1 lg:justify-center lg:p-6"
        >
          <EditorCanvas />
          <div className="w-full max-w-xl">
            <CodeOutput />
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-full shrink-0 border-t border-border bg-card p-4 lg:w-72 lg:overflow-y-auto lg:border-t-0 lg:border-l">
          <div className="space-y-5">
            <ClipPathTypeSelector />
            <Separator />
            <ShapePresets />
            <Separator />
            <InsetControls />
            <PreviewSizeControls />
            <Separator />
            <BackgroundControls />
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
