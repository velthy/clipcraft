import { useCallback } from 'react';
import { useStore } from '@/store';
import { Input } from '@/components/ui/input';

function adjustNumericValue(value: string, delta: number): string {
  const match = value.match(/^(\D*?)([\d.]+)(.*)$/);
  if (!match) return delta > 0 ? '1px' : '0px';

  const [, prefix, numStr, suffix] = match;
  const num = parseFloat(numStr);
  const newNum = Math.max(0, num + delta);
  const unit = suffix.trim() || 'px';
  return `${prefix}${newNum}${suffix || unit}`;
}

export function InsetControls() {
  const clipPath = useStore(s => s.clipPath);
  const setBorderRadius = useStore(s => s.setInsetBorderRadius);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    if (clipPath.type !== 'inset') return;
    e.preventDefault();
    const step = e.shiftKey ? 10 : 1;
    const delta = e.key === 'ArrowUp' ? step : -step;
    setBorderRadius(adjustNumericValue(clipPath.borderRadius || '0px', delta));
  }, [clipPath, setBorderRadius]);

  if (clipPath.type !== 'inset') return null;

  return (
    <div>
      <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Border Radius</h3>
      <Input
        type="text"
        placeholder="e.g. 10px, 50%, 10px 20px"
        value={clipPath.borderRadius}
        onChange={e => setBorderRadius(e.target.value)}
        onKeyDown={handleKeyDown}
        className="h-8 text-xs font-mono"
      />
    </div>
  );
}
