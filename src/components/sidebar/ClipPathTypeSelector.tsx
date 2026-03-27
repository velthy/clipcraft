import { useStore } from '@/store';
import type { ClipPathType } from '@/types';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const types: { value: ClipPathType; label: string }[] = [
  { value: 'polygon', label: 'Polygon' },
  { value: 'circle', label: 'Circle' },
  { value: 'ellipse', label: 'Ellipse' },
  { value: 'inset', label: 'Inset' },
];

export function ClipPathTypeSelector() {
  const currentType = useStore(s => s.clipPath.type);
  const setType = useStore(s => s.setClipPathType);

  return (
    <div>
      <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Type</h3>
      <Tabs value={currentType} onValueChange={v => setType(v as ClipPathType)}>
        <TabsList className="w-full">
          {types.map(t => (
            <TabsTrigger key={t.value} value={t.value} className="flex-1 text-xs">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}
