import { useCallback, useRef } from 'react';
import { useStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';

export function BackgroundControls() {
  const { visibleColor, clippedColor, imageDataUrl } = useStore(s => s.background);
  const setVisibleColor = useStore(s => s.setVisibleColor);
  const setClippedColor = useStore(s => s.setClippedColor);
  const setImageDataUrl = useStore(s => s.setImageDataUrl);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageDataUrl(reader.result as string);
    reader.readAsDataURL(file);
    e.target.value = '';
  }, [setImageDataUrl]);

  return (
    <div>
      <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Background</h3>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <label className="text-xs text-muted-foreground w-16">Visible</label>
          <div className="relative">
            <input
              type="color"
              value={visibleColor || '#ffffff'}
              onChange={e => setVisibleColor(e.target.value)}
              className="h-8 w-8 cursor-pointer rounded border border-border bg-transparent p-0.5"
            />
          </div>
          <span className="font-mono text-xs text-muted-foreground">{visibleColor || 'auto'}</span>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-muted-foreground w-16">Clipped</label>
          <div className="relative">
            <input
              type="color"
              value={clippedColor || '#000000'}
              onChange={e => setClippedColor(e.target.value)}
              className="h-8 w-8 cursor-pointer rounded border border-border bg-transparent p-0.5"
            />
          </div>
          <span className="font-mono text-xs text-muted-foreground">{clippedColor || 'auto'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1 text-xs"
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="h-3 w-3" />
            Upload Image
          </Button>
          {imageDataUrl && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setImageDataUrl(null)}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
}
