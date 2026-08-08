'use client';

import { useEffect, useState } from 'react';
import { Trash2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

type TrashedPalace = {
  _id: string;
  name: string;
  deletedAt: string;
};

export function PalaceTrashDialog({
  open,
  onOpenChange,
  onRestored,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRestored: () => void;
}) {
  const { toast } = useToast();
  const [palaces, setPalaces] = useState<TrashedPalace[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTrash = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/palaces/trash');
      if (!response.ok) {throw new Error('Failed to fetch trash');}
      const data = await response.json();
      setPalaces(data.palaces || []);
    } catch {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to load trash.' });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (open) {fetchTrash();}
  }, [open]);

  const handleRestore = async (palace: TrashedPalace) => {
    try {
      const response = await fetch(`/api/palaces/${palace._id}/restore`, { method: 'POST' });
      if (!response.ok) {throw new Error('Failed to restore palace');}
      setPalaces((prev) => prev.filter((p) => p._id !== palace._id));
      onRestored();
      toast({ title: 'Palace Restored', description: `"${palace.name}" is back in your palaces.` });
    } catch {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to restore palace. Please try again.' });
    }
  };

  const handlePermanentDelete = async (palace: TrashedPalace) => {
    try {
      const response = await fetch(`/api/palaces/${palace._id}/permanent`, { method: 'DELETE' });
      if (!response.ok) {throw new Error('Failed to permanently delete palace');}
      setPalaces((prev) => prev.filter((p) => p._id !== palace._id));
      toast({ title: 'Palace Permanently Deleted', description: `"${palace.name}" has been erased for good.` });
    } catch {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to permanently delete palace. Please try again.' });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Trash</DialogTitle>
          <DialogDescription>
            Deleted palaces are kept here for 30 days before being permanently erased.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-96 overflow-y-auto space-y-2">
          {isLoading && <p className="text-sm text-muted-foreground">Loading...</p>}
          {!isLoading && palaces.length === 0 && (
            <p className="text-sm text-muted-foreground">Trash is empty.</p>
          )}
          {palaces.map((palace) => (
            <div key={palace._id} className="flex items-center justify-between gap-2 rounded-md border p-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{palace.name}</p>
                <p className="text-xs text-muted-foreground">
                  Deleted {new Date(palace.deletedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button size="sm" variant="outline" onClick={() => handleRestore(palace)}>
                  <RotateCcw className="h-4 w-4" />
                  Restore
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handlePermanentDelete(palace)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
