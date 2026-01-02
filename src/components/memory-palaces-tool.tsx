
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle, Map, Building2, Trash2, Folder, FolderPlus, FolderOpen, ChevronRight, MoreVertical, FolderInput } from 'lucide-react';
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
import { CreatePalaceDialog } from './create-palace-dialog';
import { useToast } from '@/hooks/use-toast';

type Palace = {
  id: number;
  name: string;
  stations: number;
  description: string;
  imgSrc: string;
  imgHint: string;
  type: string;
  folderId?: string | null;
};

type PalaceFolder = {
  id: string;
  name: string;
  color: string;
  createdAt: number;
};

// This function will act as our temporary client-side "database"
const getPalacesFromStorage = (): Palace[] => {
  if (typeof window === 'undefined') return [];
  const storedPalaces = localStorage.getItem('memoryPalaces');
  return storedPalaces ? JSON.parse(storedPalaces) : [];
};

const savePalacesToStorage = (palaces: Palace[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('memoryPalaces', JSON.stringify(palaces));
  // Dispatch a storage event to sync tabs
  window.dispatchEvent(new Event('storage'));
};

const getFoldersFromStorage = (): PalaceFolder[] => {
  if (typeof window === 'undefined') return [];
  const storedFolders = localStorage.getItem('palaceFolders');
  return storedFolders ? JSON.parse(storedFolders) : [];
};

const saveFoldersToStorage = (folders: PalaceFolder[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('palaceFolders', JSON.stringify(folders));
  window.dispatchEvent(new Event('storage'));
};

export function MemoryPalacesTool() {
  const [palaces, setPalaces] = useState<Palace[]>([]);
  const [folders, setFolders] = useState<PalaceFolder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [palaceToDelete, setPalaceToDelete] = useState<Palace | null>(null);
  const [isFolderDialogOpen, setIsFolderDialogOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [folderToDelete, setFolderToDelete] = useState<PalaceFolder | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setPalaces(getPalacesFromStorage());
    setFolders(getFoldersFromStorage());

    const handleStorageChange = () => {
      setPalaces(getPalacesFromStorage());
      setFolders(getFoldersFromStorage());
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleCreatePalace = (palaceData: { name: string; description: string; stations: number; type: string }) => {
    const typeColors: Record<string, string> = {
      'house': '%234f46e5',
      'library': '%238b5cf6',
      'museum': '%23ec4899',
      'city': '%2306b6d4',
      'default': '%2310b981'
    };
    const color = typeColors[palaceData.type.toLowerCase()] || typeColors['default'];
    const newPalace = {
      id: Date.now(),
      name: palaceData.name,
      stations: palaceData.stations,
      description: palaceData.description,
      imgSrc: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect fill='${color}' width='600' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='system-ui' font-size='24' fill='white'%3E${palaceData.type}%3C/text%3E%3C/svg%3E`,
      imgHint: `${palaceData.type.toLowerCase()}`,
      type: palaceData.type,
      folderId: selectedFolder,
    };
    const updatedPalaces = [...palaces, newPalace];
    setPalaces(updatedPalaces);
    savePalacesToStorage(updatedPalaces);
    toast({
        title: 'Palace Created',
        description: `Your new palace "${newPalace.name}" has been successfully created.`,
    });
  };

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a folder name.',
      });
      return;
    }

    const folderColors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];
    const newFolder: PalaceFolder = {
      id: `folder-${Date.now()}`,
      name: newFolderName,
      color: folderColors[Math.floor(Math.random() * folderColors.length)],
      createdAt: Date.now(),
    };

    const updatedFolders = [...folders, newFolder];
    setFolders(updatedFolders);
    saveFoldersToStorage(updatedFolders);
    setNewFolderName('');
    setIsFolderDialogOpen(false);
    toast({
      title: 'Folder Created',
      description: `Folder "${newFolder.name}" has been created.`,
    });
  };

  const handleDeleteFolder = (folder: PalaceFolder) => {
    // Move palaces in this folder to root
    const updatedPalaces = palaces.map(p => 
      p.folderId === folder.id ? { ...p, folderId: null } : p
    );
    setPalaces(updatedPalaces);
    savePalacesToStorage(updatedPalaces);

    // Delete folder
    const updatedFolders = folders.filter(f => f.id !== folder.id);
    setFolders(updatedFolders);
    saveFoldersToStorage(updatedFolders);

    if (selectedFolder === folder.id) {
      setSelectedFolder(null);
    }

    toast({
      title: 'Folder Deleted',
      description: `Folder "${folder.name}" has been deleted. Palaces moved to root.`,
    });
  };

  const movePalaceToFolder = (palaceId: number, folderId: string | null) => {
    const updatedPalaces = palaces.map(p =>
      p.id === palaceId ? { ...p, folderId } : p
    );
    setPalaces(updatedPalaces);
    savePalacesToStorage(updatedPalaces);
  };

  const handleDeleteClick = (palace: Palace) => {
    setPalaceToDelete(palace);
    setIsDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (palaceToDelete) {
      const updatedPalaces = palaces.filter(p => p.id !== palaceToDelete.id);
      setPalaces(updatedPalaces);
      savePalacesToStorage(updatedPalaces);
      toast({
        variant: 'destructive',
        title: 'Palace Deleted',
        description: `The palace "${palaceToDelete.name}" has been removed.`,
      });
    }
    setIsDeleteConfirmOpen(false);
    setPalaceToDelete(null);
  };

  const filteredPalaces = selectedFolder 
    ? palaces.filter(p => p.folderId === selectedFolder)
    : palaces.filter(p => !p.folderId);

  const currentFolder = folders.find(f => f.id === selectedFolder);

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

      {/* Breadcrumb Navigation */}
      {selectedFolder && currentFolder && (
        <div className="flex items-center gap-2 mb-6 text-sm">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setSelectedFolder(null)}
            className="h-8 px-2"
          >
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

      {/* Folders Grid */}
      {!selectedFolder && folders.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Folders</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {folders.map((folder) => {
              const folderPalaceCount = palaces.filter(p => p.folderId === folder.id).length;
              return (
                <Card 
                  key={folder.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow group"
                  onClick={() => setSelectedFolder(folder.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div 
                        className="p-3 rounded-lg" 
                        style={{ backgroundColor: `${folder.color}20` }}
                      >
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

      {/* Folder Creation Dialog */}
      <AlertDialog open={isFolderDialogOpen} onOpenChange={setIsFolderDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Create New Folder</AlertDialogTitle>
            <AlertDialogDescription>
              Organize your memory palaces by creating folders.
            </AlertDialogDescription>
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
      
      <CreatePalaceDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onCreatePalace={handleCreatePalace}
      />

      <AlertDialog open={isDeleteConfirmOpen} onOpenChange={setIsDeleteConfirmOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your memory palace
                    <span className="font-bold"> &quot;{palaceToDelete?.name}&quot;</span>.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setPalaceToDelete(null)}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Palaces Section Title */}
      {!selectedFolder && folders.length > 0 && palaces.filter(p => !p.folderId).length > 0 && (
        <h3 className="text-lg font-semibold mb-4">Palaces</h3>
      )}

      {filteredPalaces.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPalaces.map((palace) => (
            <div key={palace.id} style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)', borderRadius: '0.5rem' }}>
            <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col border-0">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={palace.imgSrc}
                    alt={palace.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={palace.imgHint}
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
                      <DropdownMenuItem onClick={() => movePalaceToFolder(palace.id, null)}>
                        <Folder className="h-4 w-4 mr-2" />
                        Root (No Folder)
                      </DropdownMenuItem>
                      {folders.map((folder) => (
                        <DropdownMenuItem 
                          key={folder.id}
                          onClick={() => movePalaceToFolder(palace.id, folder.id)}
                          disabled={palace.folderId === folder.id}
                        >
                          <Folder className="h-4 w-4 mr-2" style={{ color: folder.color }} />
                          {folder.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                    <Map className="h-4 w-4" />
                    <span>{palace.stations} stations</span>
                </div>
                <CardDescription className="text-sm line-clamp-2">{palace.description.split('\n')[0]}</CardDescription>
              </CardContent>
              <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-2">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/palaces/${palace.id}`}>View Palace</Link>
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
