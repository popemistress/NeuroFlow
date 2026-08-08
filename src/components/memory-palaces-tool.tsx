
'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle, Map as MapIcon, Building2, Trash2, Folder, FolderPlus, FolderOpen, ChevronRight, MoreVertical, Trash } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CreatePalaceDialog, type CustomStation } from './create-palace-dialog';
import { PalaceTrashDialog } from './palace-trash-dialog';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';

type PalaceStation = {
  title: string;
  description: string;
  anchorIdea?: string;
  imageUrl?: string;
};

type Palace = {
  _id: string;
  name: string;
  stations: PalaceStation[];
  imgSrc: string;
  type: string;
  folderId?: string | null;
};

type PalaceFolder = {
  _id: string;
  name: string;
  color: string;
  parentId?: string | null;
};

const typeColors: Record<string, string> = {
  house: '%234f46e5',
  library: '%238b5cf6',
  museum: '%23ec4899',
  city: '%2306b6d4',
  default: '%2310b981',
};

function placeholderImage(type: string): string {
  const color = typeColors[type.toLowerCase()] || typeColors['default'];
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect fill='${color}' width='600' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='system-ui' font-size='24' fill='white'%3E${type}%3C/text%3E%3C/svg%3E`;
}

// Legacy localStorage shape (pre-database migration) — kept only long enough
// to read and migrate any data still sitting in a returning user's browser.
type LegacyPalace = {
  id: number;
  name: string;
  stations: number;
  description: string;
  imgSrc: string;
  type: string;
  folderId?: string | null;
};
type LegacyFolder = { id: string; name: string; color: string };

function parseLegacyStations(description: string): PalaceStation[] {
  return description.split('\n\n\n').map((stationText) => {
    const [title, desc, anchor] = stationText.split('\n\n');
    return {
      title: title || 'Station',
      description: desc || '',
      anchorIdea: anchor?.replace('Anchor Idea: ', ''),
    };
  });
}

/**
 * One-time migration of any palaces/folders left in localStorage from
 * before the primary /palaces UI was backed by the database (it used to be
 * a purely client-side "database" — no sync, no backup, gone on browser
 * clear). Pushes each legacy palace to the real API, then clears the
 * localStorage keys so this never runs twice.
 */
async function migrateLegacyPalaces(toast: ReturnType<typeof useToast>['toast']): Promise<boolean> {
  if (typeof window === 'undefined') {return false;}

  const rawPalaces = localStorage.getItem('memoryPalaces');
  if (!rawPalaces) {return false;}

  let legacyPalaces: LegacyPalace[] = [];
  try {
    legacyPalaces = JSON.parse(rawPalaces);
  } catch {
    localStorage.removeItem('memoryPalaces');
    return false;
  }
  if (!Array.isArray(legacyPalaces) || legacyPalaces.length === 0) {
    localStorage.removeItem('memoryPalaces');
    return false;
  }

  const rawFolders = localStorage.getItem('palaceFolders');
  let legacyFolders: LegacyFolder[] = [];
  try {
    legacyFolders = rawFolders ? JSON.parse(rawFolders) : [];
  } catch {
    legacyFolders = [];
  }

  // Map legacy folder id -> new server-assigned folder id
  const folderIdMap = new Map<string, string>();
  for (const folder of legacyFolders) {
    try {
      const response = await fetch('/api/palace-folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: folder.name, color: folder.color }),
      });
      if (response.ok) {
        const data = await response.json();
        folderIdMap.set(folder.id, data.folder._id);
      }
    } catch {
      // best-effort — a folder failing to migrate shouldn't block the palaces
    }
  }

  let migratedCount = 0;
  for (const legacy of legacyPalaces) {
    try {
      const response = await fetch('/api/palaces', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: legacy.name,
          type: legacy.type,
          imgSrc: legacy.imgSrc,
          stations: parseLegacyStations(legacy.description || ''),
          folderId: legacy.folderId ? folderIdMap.get(legacy.folderId) ?? null : null,
        }),
      });
      if (response.ok) {migratedCount++;}
    } catch {
      // best-effort — continue migrating the rest even if one fails
    }
  }

  localStorage.removeItem('memoryPalaces');
  localStorage.removeItem('palaceFolders');

  if (migratedCount > 0) {
    toast({
      title: 'Palaces Migrated',
      description: `Moved ${migratedCount} palace${migratedCount === 1 ? '' : 's'} from this browser into your account so they sync across devices.`,
    });
  }

  return migratedCount > 0;
}

export function MemoryPalacesTool() {
  const [palaces, setPalaces] = useState<Palace[]>([]);
  const [folders, setFolders] = useState<PalaceFolder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [palaceToDelete, setPalaceToDelete] = useState<Palace | null>(null);
  const [isTrashOpen, setIsTrashOpen] = useState(false);
  const [isFolderDialogOpen, setIsFolderDialogOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchPalaces = useCallback(async () => {
    const response = await fetch('/api/palaces');
    if (response.ok) {
      const data = await response.json();
      setPalaces(data.palaces || []);
    }
  }, []);

  const fetchFolders = useCallback(async () => {
    const response = await fetch('/api/palace-folders');
    if (response.ok) {
      const data = await response.json();
      setFolders(data.folders || []);
    }
  }, []);

  useEffect(() => {
    (async () => {
      const migrated = await migrateLegacyPalaces(toast);
      await Promise.all([fetchPalaces(), fetchFolders()]);
      setIsLoading(false);
      if (migrated) {
        await fetchPalaces();
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreatePalace = async (palaceData: { name: string; stations: CustomStation[]; type: string }) => {
    try {
      const response = await fetch('/api/palaces', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: palaceData.name,
          type: palaceData.type,
          imgSrc: placeholderImage(palaceData.type),
          stations: palaceData.stations,
          folderId: selectedFolder,
        }),
      });

      if (!response.ok) {throw new Error('Failed to create palace');}
      await fetchPalaces();
      toast({
        title: 'Palace Created',
        description: `Your new palace "${palaceData.name}" has been successfully created.`,
      });
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to create palace. Please try again.',
      });
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please enter a folder name.' });
      return;
    }

    const folderColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];
    const color = folderColors[Math.floor(Math.random() * folderColors.length)];

    try {
      const response = await fetch('/api/palace-folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newFolderName, color, parentId: selectedFolder }),
      });
      if (!response.ok) {throw new Error('Failed to create folder');}
      await fetchFolders();
      setNewFolderName('');
      setIsFolderDialogOpen(false);
      toast({ title: 'Folder Created', description: `Folder "${newFolderName}" has been created.` });
    } catch {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to create folder. Please try again.' });
    }
  };

  const handleDeleteFolder = async (folder: PalaceFolder) => {
    try {
      const response = await fetch(`/api/palace-folders?id=${folder._id}`, { method: 'DELETE' });
      if (!response.ok) {throw new Error('Failed to delete folder');}
      await Promise.all([fetchFolders(), fetchPalaces()]);
      if (selectedFolder === folder._id) {setSelectedFolder(null);}
      toast({
        title: 'Folder Deleted',
        description: `Folder "${folder.name}" has been deleted. Palaces moved to root.`,
      });
    } catch {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to delete folder. Please try again.' });
    }
  };

  const movePalaceToFolder = async (palaceId: string, folderId: string | null) => {
    const palace = palaces.find((p) => p._id === palaceId);
    if (!palace) {return;}
    try {
      const response = await fetch(`/api/palaces/${palaceId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: palace.name,
          type: palace.type,
          imgSrc: palace.imgSrc,
          stations: palace.stations,
          folderId,
        }),
      });
      if (!response.ok) {throw new Error('Failed to move palace');}
      await fetchPalaces();
    } catch {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to move palace. Please try again.' });
    }
  };

  const handleDeleteClick = (palace: Palace) => {
    setPalaceToDelete(palace);
    setIsDeleteConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (palaceToDelete) {
      const deletedPalace = palaceToDelete;
      try {
        const response = await fetch(`/api/palaces/${deletedPalace._id}`, { method: 'DELETE' });
        if (!response.ok) {throw new Error('Failed to delete palace');}
        await fetchPalaces();
        toast({
          variant: 'destructive',
          title: 'Palace Deleted',
          description: `"${deletedPalace.name}" was moved to trash.`,
          action: (
            <ToastAction
              altText="Undo delete"
              onClick={async () => {
                try {
                  const restoreResponse = await fetch(`/api/palaces/${deletedPalace._id}/restore`, { method: 'POST' });
                  if (!restoreResponse.ok) {throw new Error('Failed to restore palace');}
                  await fetchPalaces();
                  toast({ title: 'Palace Restored', description: `"${deletedPalace.name}" is back.` });
                } catch {
                  toast({ variant: 'destructive', title: 'Error', description: 'Failed to undo delete.' });
                }
              }}
            >
              Undo
            </ToastAction>
          ),
        });
      } catch {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to delete palace. Please try again.' });
      }
    }
    setIsDeleteConfirmOpen(false);
    setPalaceToDelete(null);
  };

  const filteredPalaces = selectedFolder
    ? palaces.filter((p) => p.folderId === selectedFolder)
    : palaces.filter((p) => !p.folderId);

  const currentFolder = folders.find((f) => f._id === selectedFolder);

  return (
    <>
      <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 mb-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">Your Mental Blueprints</h2>
          <p className="text-muted-foreground mt-1">
            Organize and manage the architecture of your mind.
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button onClick={() => setIsTrashOpen(true)} variant="outline" size="icon" title="Trash">
            <Trash className="h-4 w-4" />
          </Button>
          <Button onClick={() => setIsFolderDialogOpen(true)} variant="outline" className="flex-1 md:flex-none">
            <FolderPlus className="h-4 w-4" />
            New Folder
          </Button>
          <Button onClick={() => setIsDialogOpen(true)} className="flex-1 md:flex-none">
            <PlusCircle className="h-4 w-4" />
            Create Palace
          </Button>
        </div>
      </div>

      <PalaceTrashDialog open={isTrashOpen} onOpenChange={setIsTrashOpen} onRestored={fetchPalaces} />

      {selectedFolder && currentFolder && (
        <div className="flex items-center gap-2 mb-6 text-sm">
          <Button variant="ghost" size="sm" onClick={() => setSelectedFolder(null)} className="h-8 px-2">
            <Folder className="h-4 w-4 mr-1" />
            All Palaces
          </Button>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <div className="flex items-center gap-2 px-2 py-1 rounded-md" style={{ backgroundColor: `${currentFolder.color}20` }}>
            <FolderOpen className="h-4 w-4" style={{ color: currentFolder.color }} />
            <span className="font-medium">{currentFolder.name}</span>
          </div>
        </div>
      )}

      {!selectedFolder && folders.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Folders</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {folders.map((folder) => {
              const folderPalaceCount = palaces.filter((p) => p.folderId === folder._id).length;
              return (
                <Card
                  key={folder._id}
                  className="cursor-pointer hover:shadow-lg transition-shadow group"
                  onClick={() => setSelectedFolder(folder._id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-lg" style={{ backgroundColor: `${folder.color}20` }}>
                        <Folder className="h-6 w-6" style={{ color: folder.color }} />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteFolder(folder);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <h4 className="font-semibold mb-1">{folder.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {folderPalaceCount} {folderPalaceCount === 1 ? 'palace' : 'palaces'}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      <AlertDialog open={isFolderDialogOpen} onOpenChange={setIsFolderDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Create New Folder</AlertDialogTitle>
            <AlertDialogDescription>Organize your memory palaces by creating folders.</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <input
              type="text"
              placeholder="Folder name..."
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              autoFocus
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setNewFolderName('')}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleCreateFolder}>Create Folder</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <CreatePalaceDialog isOpen={isDialogOpen} onOpenChange={setIsDialogOpen} onCreatePalace={handleCreatePalace} />

      <AlertDialog open={isDeleteConfirmOpen} onOpenChange={setIsDeleteConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this palace?</AlertDialogTitle>
            <AlertDialogDescription>
              This will move your memory palace
              <span className="font-bold"> &quot;{palaceToDelete?.name}&quot;</span> to the trash.
              It stays recoverable there for 30 days.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPalaceToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {!selectedFolder && folders.length > 0 && palaces.filter((p) => !p.folderId).length > 0 && (
        <h3 className="text-lg font-semibold mb-4">Palaces</h3>
      )}

      {isLoading ? (
        <div className="flex h-96 w-full items-center justify-center text-muted-foreground">Loading palaces...</div>
      ) : filteredPalaces.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPalaces.map((palace) => (
            <div key={palace._id} style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)', borderRadius: '0.5rem' }}>
              <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col border-0">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={palace.imgSrc || placeholderImage(palace.type || 'Custom')}
                      alt={palace.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow">
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="font-headline text-lg">{palace.name}</CardTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Move to Folder</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => movePalaceToFolder(palace._id, null)}>
                          <Folder className="h-4 w-4 mr-2" />
                          Root (No Folder)
                        </DropdownMenuItem>
                        {folders.map((folder) => (
                          <DropdownMenuItem
                            key={folder._id}
                            onClick={() => movePalaceToFolder(palace._id, folder._id)}
                            disabled={palace.folderId === folder._id}
                          >
                            <Folder className="h-4 w-4 mr-2" style={{ color: folder.color }} />
                            {folder.name}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                    <MapIcon className="h-4 w-4" />
                    <span>{palace.stations?.length ?? 0} stations</span>
                  </div>
                  <CardDescription className="text-sm line-clamp-2">
                    {palace.stations?.[0]?.title}
                  </CardDescription>
                </CardContent>
                <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-2">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/palaces/${palace._id}`}>View Palace</Link>
                  </Button>
                  <Button variant="destructive" size="icon" className="w-full" onClick={() => handleDeleteClick(palace)}>
                    <Trash2 />
                    <span className="sr-only">Delete Palace</span>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex h-96 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 text-center">
          <Building2 className="h-16 w-16 text-muted-foreground/50" />
          <h3 className="mt-4 text-xl font-semibold">No Memory Palaces Yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">Start by creating your first mental space to store memories.</p>
          <Button onClick={() => setIsDialogOpen(true)} className="mt-6">
            <PlusCircle />
            Create New Palace
          </Button>
        </div>
      )}
    </>
  );
}
