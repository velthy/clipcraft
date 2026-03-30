import { useStore } from '@/store';
import { presets } from '@/lib/presets';
import { clipPathToCss } from '@/lib/clip-path-css';
import { Plus } from 'lucide-react';

export function ShapePresets() {
  const activePresetId = useStore(s => s.activePresetId);
  const applyPreset = useStore(s => s.applyPreset);

  return (
    <div>
      <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Presets</h3>
      <div className="grid grid-cols-4 gap-2 lg:grid-cols-3">
        {presets.map(preset => {
          const css = clipPathToCss(preset.shape);
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              className={`group flex flex-col items-center gap-1.5 rounded-lg border p-2 transition-all hover:border-primary/50 hover:bg-accent ${
                isActive ? 'border-primary bg-accent' : 'border-border'
              }`}
              onClick={() => applyPreset(preset.id)}
            >
              <div className="relative flex h-10 w-10 items-center justify-center">
                {preset.id === 'custom' ? (
                  <Plus className="h-5 w-5 text-muted-foreground group-hover:text-foreground" />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-muted-foreground/20" />
                    <div
                      className="absolute inset-0 bg-primary transition-[clip-path] duration-300"
                      style={{ clipPath: css }}
                    />
                  </>
                )}
              </div>
              <span className="text-[10px] leading-tight text-muted-foreground group-hover:text-foreground">
                {preset.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
