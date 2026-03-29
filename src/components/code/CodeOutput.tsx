import { useState, useCallback, useRef, useEffect } from 'react';
import { useStore } from '@/store';
import { clipPathToCss } from '@/lib/clip-path-css';
import { parseCssClipPath } from '@/lib/clip-path-parser';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';

export function CodeOutput() {
  const clipPath = useStore(s => s.clipPath);
  const setClipPath = useStore(s => s.setClipPath);
  const cssValue = clipPathToCss(clipPath);
  const fullCss = `clip-path: ${cssValue};`;

  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [hasError, setHasError] = useState(false);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleStartEdit = useCallback(() => {
    setIsEditing(true);
    setEditValue(cssValue);
    setHasError(false);
  }, [cssValue]);

  const handleCommit = useCallback(() => {
    const parsed = parseCssClipPath(editValue.trim());
    if (parsed) {
      setClipPath(parsed);
      setHasError(false);
    } else {
      setHasError(true);
      return; // Keep editing
    }
    setIsEditing(false);
  }, [editValue, setClipPath]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleCommit();
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setHasError(false);
    }
  }, [handleCommit]);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(fullCss);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [fullCss]);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, [isEditing]);

  return (
    <div className="mt-4 w-full">
      <div
        className={`relative rounded-lg border bg-muted/50 font-mono text-sm transition-colors ${
          hasError ? 'border-destructive' : 'border-border'
        }`}
      >
        {isEditing ? (
          <textarea
            ref={textareaRef}
            value={editValue}
            onChange={e => { setEditValue(e.target.value); setHasError(false); }}
            onBlur={handleCommit}
            onKeyDown={handleKeyDown}
            className="w-full resize-none bg-transparent p-3 pr-12 outline-none"
            rows={2}
            spellCheck={false}
          />
        ) : (
          <div
            className="cursor-text overflow-x-auto p-3 pr-12 whitespace-nowrap"
            onClick={handleStartEdit}
          >
            <span className="text-muted-foreground">clip-path: </span>
            <span className="text-foreground">{cssValue}</span>
            <span className="text-muted-foreground">;</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex w-16 items-center justify-end bg-gradient-to-l from-muted/80 to-transparent pr-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="pointer-events-auto h-8 w-8"
            onClick={handleCopy}
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      {hasError && (
        <p className="mt-1 text-xs text-destructive">Invalid clip-path syntax. Press Escape to cancel.</p>
      )}
    </div>
  );
}
