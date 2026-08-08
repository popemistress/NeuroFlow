
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlusCircle, Building2, Trash2, Edit, Folder, FolderPlus, FolderOpen, ChevronRight, MoreVertical, Trash } from 'lucide-react';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { PalaceTrashDialog } from './palace-trash-dialog';

type PalaceRoom = {
  name: string;
  supportImageCount: number;
};

type Palace = {
  _id: string;
  name: string;
  matterportLink: string;
  imgSrc?: string;
  folderId?: string | null;
  rooms?: PalaceRoom[];
};

type PalaceFolder = {
  _id: string;
  name: string;
  color: string;
  parentId?: string | null;
  createdAt: Date;
};

export function MatterportTool() {
  const [palaces, setPalaces] = useState<Palace[]>([]);
  const [folders, setFolders] = useState<PalaceFolder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
  const [isViewDialogOpen, setViewDialogOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isTrashOpen, setIsTrashOpen] = useState(false);
  const [isFolderDialogOpen, setIsFolderDialogOpen] = useState(false);
  
  const [palaceToDelete, setPalaceToDelete] = useState<Palace | null>(null);
  const [palaceToView, setPalaceToView] = useState<Palace | null>(null);
  const [palaceToEdit, setPalaceToEdit] = useState<Palace | null>(null);

  const [palaceName, setPalaceName] = useState('');
  const [matterportLink, setMatterportLink] = useState('');
  const [imgSrc, setImgSrc] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [isGeneratingScreenshot, setIsGeneratingScreenshot] = useState(false);
  
  // Room management state
  const [rooms, setRooms] = useState<PalaceRoom[]>([]);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomImageCount, setNewRoomImageCount] = useState(0);
  
  const { toast } = useToast();

  const folderColors = [
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#8b5cf6' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Orange', value: '#f59e0b' },
    { name: 'Green', value: '#10b981' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Emerald', value: '#059669' },
    { name: 'Black', value: '#1f2937' },
    { name: 'Teal', value: '#14b8a6' },
    { name: 'Rose', value: '#f43f5e' },
  ];

  // Convert Matterport URL to embed format
  const convertToEmbedUrl = (url: string): string => {
    // Extract the model ID from various Matterport URL formats
    const patterns = [
      /matterport\.com\/show\/\?m=([a-zA-Z0-9]+)/,
      /discover\.matterport\.com\/space\/([a-zA-Z0-9]+)/,
      /my\.matterport\.com\/show\/\?m=([a-zA-Z0-9]+)/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return `https://my.matterport.com/show/?m=${match[1]}&title=0&help=0&qs=1&brand=0`;
      }
    }

    // If already in embed format or unrecognized, return as is
    return url;
  };

  // Generate thumbnail URL from Matterport model ID
  const generateThumbnailUrl = (embedUrl: string): string => {
    const match = embedUrl.match(/m=([a-zA-Z0-9]+)/);
    if (match && match[1]) {
      // Use MatterPort's official thumbnail API
      return `https://my.matterport.com/api/v1/player/models/${match[1]}/thumb`;
    }
    return '';
  };

  // Generate screenshot using API
  const generateScreenshot = async (embedUrl: string, palaceId?: number): Promise<string> => {
    try {
      console.log('Generating screenshot for:', embedUrl);
      const response = await fetch('/api/generate-matterport-screenshot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          matterportUrl: embedUrl,
          palaceId: palaceId || Date.now(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Screenshot API error:', errorData);
        throw new Error('Failed to generate screenshot');
      }

      const data = await response.json();
      console.log('Screenshot generated:', data);
      return data.imageUrl;
    } catch (error) {
      console.error('Error generating screenshot:', error);
      // Fallback to CDN thumbnail
      const fallbackUrl = generateThumbnailUrl(embedUrl);
      console.log('Using fallback URL:', fallbackUrl);
      return fallbackUrl;
    }
  };

  // Fetch palaces from API
  const fetchPalaces = async () => {
    try {
      const response = await fetch('/api/palaces');
      if (response.ok) {
        const data = await response.json();
        setPalaces(data.palaces);
      } else {
        console.error('Failed to fetch palaces');
      }
    } catch (error) {
      console.error('Error fetching palaces:', error);
    }
  };

  // Fetch folders from API
  const fetchFolders = async () => {
    try {
      const response = await fetch('/api/palace-folders');
      if (response.ok) {
        const data = await response.json();
        setFolders(data.folders);
      } else {
        console.error('Failed to fetch folders');
      }
    } catch (error) {
      console.error('Error fetching folders:', error);
    }
  };

  useEffect(() => {
    fetchPalaces();
    fetchFolders();
  }, []);

  const resetCreateDialog = () => {
    setPalaceName('');
    setMatterportLink('');
    setImgSrc('');
    setRooms([]);
    setNewRoomName('');
    setNewRoomImageCount(0);
    setPalaceToEdit(null);
    setCreateDialogOpen(false);
  };

  const handleCreatePalace = async () => {
    if (!palaceName || !matterportLink) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please provide both a name and a Matterport link.',
        });
        return;
    }

    setIsGeneratingScreenshot(true);
    const embedUrl = convertToEmbedUrl(matterportLink);
    
    try {
      // Use CDN thumbnail for now (Puppeteer can be added later)
      const thumbnailUrl = generateThumbnailUrl(embedUrl);
      console.log('Using thumbnail URL:', thumbnailUrl);

      if (palaceToEdit) {
        // Edit existing palace
        const response = await fetch(`/api/palaces/${palaceToEdit._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: palaceName,
            matterportLink: embedUrl,
            imgSrc: thumbnailUrl,
            folderId: palaceToEdit.folderId, // Preserve existing folder
            rooms: rooms, // Include room data
          }),
        });

        if (response.ok) {
          await fetchPalaces(); // Refresh the list
          toast({
            title: 'Palace Updated',
            description: `"${palaceName}" has been successfully updated.`,
          });
        } else {
          throw new Error('Failed to update palace');
        }
      } else {
        // Create new palace
        const response = await fetch('/api/palaces', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: palaceName,
            matterportLink: embedUrl,
            imgSrc: thumbnailUrl,
            folderId: selectedFolder, // Assign to current folder
            rooms: rooms, // Include room data
          }),
        });

        if (response.ok) {
          await fetchPalaces(); // Refresh the list
          toast({
            title: 'Palace Created',
            description: `Your new virtual palace "${palaceName}" has been successfully created.`,
          });
        } else {
          throw new Error('Failed to create palace');
        }
      }
    } catch (error) {
      console.error('Error creating palace:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save palace. Please try again.',
      });
    } finally {
      setIsGeneratingScreenshot(false);
      resetCreateDialog();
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
        const response = await fetch(`/api/palaces/${deletedPalace._id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          await fetchPalaces(); // Refresh the list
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
        } else {
          throw new Error('Failed to delete palace');
        }
      } catch (error) {
        console.error('Error deleting palace:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to delete palace. Please try again.',
        });
      }
    }
    setIsDeleteConfirmOpen(false);
    setPalaceToDelete(null);
  };
  
  const handleViewClick = (palace: Palace) => {
    setPalaceToView(palace);
    setViewDialogOpen(true);
  };

  const handleEditClick = (palace: Palace) => {
    setPalaceToEdit(palace);
    setPalaceName(palace.name);
    setMatterportLink(palace.matterportLink);
    setImgSrc(palace.imgSrc || '');
    setRooms(palace.rooms || []);
    setCreateDialogOpen(true);
  };

  const handleAddRoom = () => {
    if (!newRoomName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a room name.',
      });
      return;
    }

    const newRoom: PalaceRoom = {
      name: newRoomName,
      supportImageCount: newRoomImageCount,
    };

    setRooms([...rooms, newRoom]);
    setNewRoomName('');
    setNewRoomImageCount(0);
  };

  const handleRemoveRoom = (index: number) => {
    setRooms(rooms.filter((_, i) => i !== index));
  };

  const handleUpdateRoomCount = (index: number, count: number) => {
    const updatedRooms = [...rooms];
    updatedRooms[index].supportImageCount = count;
    setRooms(updatedRooms);
  };

  const getTotalSupportImages = (palaceRooms?: PalaceRoom[]) => {
    if (!palaceRooms || palaceRooms.length === 0) {return 0;}
    return palaceRooms.reduce((total, room) => total + room.supportImageCount, 0);
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a folder name.',
      });
      return;
    }

    try {
      const response = await fetch('/api/palace-folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newFolderName,
          color: selectedColor,
          parentId: selectedFolder, // Create subfolder in current folder
        }),
      });

      if (response.ok) {
        await fetchFolders();
        setNewFolderName('');
        setSelectedColor('#3b82f6'); // Reset to default color
        setIsFolderDialogOpen(false);
        toast({
          title: 'Folder Created',
          description: `Folder "${newFolderName}" has been created.`,
        });
      } else {
        throw new Error('Failed to create folder');
      }
    } catch (error) {
      console.error('Error creating folder:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to create folder. Please try again.',
      });
    }
  };

  const handleDeleteFolder = async (folder: PalaceFolder) => {
    try {
      const response = await fetch(`/api/palace-folders?id=${folder._id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchFolders();
        await fetchPalaces(); // Refresh palaces as they may have been moved
        if (selectedFolder === folder._id) {
          setSelectedFolder(null);
        }
        toast({
          title: 'Folder Deleted',
          description: `Folder "${folder.name}" has been deleted. Palaces moved to root.`,
        });
      } else {
        throw new Error('Failed to delete folder');
      }
    } catch (error) {
      console.error('Error deleting folder:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete folder. Please try again.',
      });
    }
  };

  const movePalaceToFolder = async (palaceId: string, folderId: string | null) => {
    try {
      const palace = palaces.find(p => p._id === palaceId);
      if (!palace) {return;}

      const response = await fetch(`/api/palaces/${palaceId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          folderId,
          // Include ALL existing palace data to preserve it
          name: palace.name,
          matterportLink: palace.matterportLink,
          imgSrc: palace.imgSrc, // Preserve the image
        }),
      });

      if (response.ok) {
        await fetchPalaces();
        toast({
          title: 'Palace Moved',
          description: 'Palace has been moved successfully.',
        });
      } else {
        throw new Error('Failed to move palace');
      }
    } catch (error) {
      console.error('Error moving palace:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to move palace. Please try again.',
      });
    }
  };

  const filteredPalaces = selectedFolder 
    ? palaces.filter(p => p.folderId === selectedFolder)
    : palaces.filter(p => !p.folderId);

  // Filter folders to show only those at the current level
  const currentLevelFolders = folders.filter(f => 
    selectedFolder ? f.parentId === selectedFolder : !f.parentId
  );

  const currentFolder = folders.find(f => f._id === selectedFolder);

  // Build breadcrumb path
  const getBreadcrumbPath = (folderId: string | null): PalaceFolder[] => {
    if (!folderId) {return [];}
    const folder = folders.find(f => f._id === folderId);
    if (!folder) {return [];}
    return [...getBreadcrumbPath(folder.parentId || null), folder];
  };

  const breadcrumbPath = getBreadcrumbPath(selectedFolder);

  return (
    <>
      <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 mb-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">Virtual Palaces</h2>
          <p className="text-muted-foreground mt-1">
            Create and explore your virtual memory palaces using MatterPort tours. Copy your Virtual Palace link from here: <a href="https://discover.matterport.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://discover.matterport.com</a>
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
          <Button onClick={() => setCreateDialogOpen(true)} className="flex-1 md:flex-none">
            <PlusCircle className="h-4 w-4" />
            Create Palace
          </Button>
        </div>
      </div>

      <PalaceTrashDialog open={isTrashOpen} onOpenChange={setIsTrashOpen} onRestored={fetchPalaces} />

      {/* Breadcrumb Navigation */}
      {breadcrumbPath.length > 0 && (
        <div className="flex items-center gap-2 mb-6 text-sm flex-wrap">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setSelectedFolder(null)}
            className="h-8 px-2"
          >
            <Folder className="h-4 w-4 mr-1" />
            All Palaces
          </Button>
          {breadcrumbPath.map((folder, index) => (
            <div key={folder._id} className="flex items-center gap-2">
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedFolder(folder._id)}
                className="h-8 px-2"
                style={{ 
                  backgroundColor: index === breadcrumbPath.length - 1 ? `${folder.color}20` : 'transparent'
                }}
              >
                {index === breadcrumbPath.length - 1 ? (
                  <FolderOpen className="h-4 w-4 mr-1" style={{ color: folder.color }} />
                ) : (
                  <Folder className="h-4 w-4 mr-1" style={{ color: folder.color }} />
                )}
                <span className={index === breadcrumbPath.length - 1 ? 'font-medium' : ''}>
                  {folder.name}
                </span>
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Folders Grid */}
      {currentLevelFolders.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">{selectedFolder ? 'Subfolders' : 'Folders'}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {currentLevelFolders.map((folder) => {
              const folderPalaceCount = palaces.filter(p => p.folderId === folder._id).length;
              const subfolderCount = folders.filter(f => f.parentId === folder._id).length;
              return (
                <Card 
                  key={folder._id}
                  className="cursor-pointer hover:shadow-lg transition-shadow group"
                  onClick={() => setSelectedFolder(folder._id)}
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
                      {subfolderCount > 0 && ` • ${subfolderCount} ${subfolderCount === 1 ? 'subfolder' : 'subfolders'}`}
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
            <AlertDialogTitle>Create New {selectedFolder ? 'Subfolder' : 'Folder'}</AlertDialogTitle>
            <AlertDialogDescription>
              {selectedFolder 
                ? `Create a subfolder inside "${currentFolder?.name}".`
                : 'Organize your virtual palaces by creating folders.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4 space-y-4">
            <div>
              <Label htmlFor="folder-name" className="text-sm font-medium mb-2 block">
                Folder Name
              </Label>
              <input
                id="folder-name"
                type="text"
                placeholder="e.g., Work, Personal, Study..."
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Choose Color
              </Label>
              <div className="grid grid-cols-6 gap-2">
                {folderColors.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setSelectedColor(color.value)}
                    className={`h-10 w-10 rounded-md transition-all hover:scale-110 ${
                      selectedColor === color.value 
                        ? 'ring-2 ring-offset-2 ring-primary scale-110' 
                        : 'hover:ring-2 hover:ring-offset-2 hover:ring-gray-300'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  >
                    {selectedColor === color.value && (
                      <svg
                        className="w-5 h-5 mx-auto text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7"></path>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => {
              setNewFolderName('');
              setSelectedColor('#3b82f6');
            }}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleCreateFolder}>Create Folder</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      {/* Create/Edit Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" onEscapeKeyDown={resetCreateDialog}>
            <DialogHeader>
                <DialogTitle>{palaceToEdit ? 'Edit' : 'Create New'} Virtual Palace</DialogTitle>
                <DialogDescription>
                    Provide a name and the MatterPort tour link for your virtual palace.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">Name</Label>
                    <Input id="name" value={palaceName} onChange={e => setPalaceName(e.target.value)} className="col-span-3" placeholder="e.g., My Childhood Home" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="link" className="text-right">Matterport Link</Label>
                    <Input id="link" value={matterportLink} onChange={e => setMatterportLink(e.target.value)} className="col-span-3" placeholder="https://discover.matterport.com/space/... or https://my.matterport.com/show/?m=..."/>
                </div>

                {/* Room Management Section */}
                <div className="col-span-4 border-t pt-4 mt-2">
                  <h3 className="text-lg font-semibold mb-3">Rooms & Support Images</h3>
                  
                  {/* Add New Room */}
                  <div className="bg-muted/50 rounded-lg p-4 mb-4">
                    <Label className="text-sm font-medium mb-2 block">Add Room</Label>
                    <div className="flex gap-2 mb-2 items-end">
                      <div className="flex-1">
                        <Input
                          placeholder="Room name (e.g., Living Room)"
                          value={newRoomName}
                          onChange={(e) => setNewRoomName(e.target.value)}
                        />
                      </div>
                      <div className="w-32">
                        <Label className="text-xs text-muted-foreground mb-1 block">Support Images</Label>
                        <Input
                          type="number"
                          min="0"
                          placeholder="0"
                          value={newRoomImageCount}
                          onChange={(e) => setNewRoomImageCount(parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <Button onClick={handleAddRoom} size="sm">Add</Button>
                    </div>
                  </div>

                  {/* Existing Rooms List */}
                  {rooms.length > 0 && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Rooms ({rooms.length})</Label>
                      {rooms.map((room, index) => (
                        <div key={index} className="flex items-center gap-2 bg-card border rounded-lg p-3">
                          <div className="flex-1">
                            <p className="font-medium">{room.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {room.supportImageCount} support {room.supportImageCount === 1 ? 'image' : 'images'}
                            </p>
                          </div>
                          <Input
                            type="number"
                            min="0"
                            value={room.supportImageCount}
                            onChange={(e) => handleUpdateRoomCount(index, parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveRoom(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mt-3">
                        <p className="text-sm font-semibold text-primary">
                          Total Support Images: {getTotalSupportImages(rooms)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
            </div>
            <DialogFooter>
                <Button variant="ghost" onClick={resetCreateDialog} disabled={isGeneratingScreenshot}>Cancel</Button>
                <Button onClick={handleCreatePalace} disabled={isGeneratingScreenshot}>
                  {isGeneratingScreenshot ? 'Creating...' : 'Save'}
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-6xl w-full h-[90vh] flex flex-col">
            <DialogHeader className="flex-row justify-between items-center pr-10">
                <DialogTitle>{palaceToView?.name}</DialogTitle>
            </DialogHeader>
            <div className="relative w-full flex-grow rounded-2xl overflow-hidden shadow-lg">
                {palaceToView && (
                    <iframe
                        src={palaceToView.matterportLink}
                        frameBorder="0"
                        allowFullScreen
                        allow="xr-spatial-tracking"
                        className="absolute top-0 left-0 w-full h-full border-0"
                        title="Matterport Virtual Tour"
                    ></iframe>
                )}
            </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteConfirmOpen} onOpenChange={setIsDeleteConfirmOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Delete this palace?</AlertDialogTitle>
                <AlertDialogDescription>
                    This will move your virtual palace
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

      {/* Palaces Section Title */}
      {!selectedFolder && currentLevelFolders.length > 0 && palaces.filter(p => !p.folderId).length > 0 && (
        <h3 className="text-lg font-semibold mb-4">Palaces</h3>
      )}

      {filteredPalaces.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPalaces.map((palace) => {
            console.log('Rendering palace:', palace.name, 'Image:', palace.imgSrc);
            return (
            <div key={palace._id} style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)', borderRadius: '0.5rem' }}>
            <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col border-0">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full bg-secondary text-muted-foreground flex items-center justify-center overflow-hidden">
                    {palace.imgSrc ? (
                      // Use regular img tag for all images (simpler and works with API redirects)
                      <img
                        src={palace.imgSrc}
                        alt={palace.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          // Fallback to icon if image fails to load
                          console.error('Image failed to load:', palace.imgSrc);
                          e.currentTarget.style.display = 'none';
                          const fallbackIcon = e.currentTarget.parentElement?.querySelector('.fallback-icon');
                          if (fallbackIcon) {
                            fallbackIcon.classList.remove('hidden');
                          }
                        }}
                        onLoad={() => {
                          console.log('Image loaded successfully:', palace.imgSrc);
                        }}
                      />
                    ) : null}
                    <Building2 className={`w-16 h-16 fallback-icon ${palace.imgSrc ? 'hidden' : ''}`} />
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
                <CardDescription className="text-sm line-clamp-2 break-all">{palace.matterportLink}</CardDescription>
                {palace.rooms && palace.rooms.length > 0 && (
                  <div className="mt-3 pt-3 border-t">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Rooms:</span>
                      <span className="font-medium">{palace.rooms.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-1">
                      <span className="text-muted-foreground">Support Images:</span>
                      <span className="font-semibold text-primary">{getTotalSupportImages(palace.rooms)}</span>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="p-4 pt-0 grid grid-cols-3 gap-2">
                  <Button variant="outline" className="w-full" onClick={() => handleViewClick(palace)}>
                    Explore
                  </Button>
                  <Button variant="secondary" className="w-full" onClick={() => handleEditClick(palace)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="destructive" className="w-full" onClick={() => handleDeleteClick(palace)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
              </CardFooter>
            </Card>
            </div>
          );
          })}
        </div>
      ) : (
        <div className="flex h-96 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 text-center">
          <Building2 className="h-16 w-16 text-muted-foreground/50" />
          <h3 className="mt-4 text-xl font-semibold">No Memory Palaces Yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">Start by creating your first virtual palace.</p>
          <Button onClick={() => setCreateDialogOpen(true)} className="mt-6">
            <PlusCircle />
            Create New Palace
          </Button>
        </div>
      )}
    </>
  );
}
