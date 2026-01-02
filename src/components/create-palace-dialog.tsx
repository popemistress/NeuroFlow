
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { palaceTemplates, PalaceTemplate, homePalaceTemplates } from '@/lib/palace-templates';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Pencil, LayoutGrid, PlusCircle, Trash2 } from 'lucide-react';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';

type CreatePalaceDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onCreatePalace: (palaceData: { name: string; description: string; stations: number; type: string }) => void;
};

type CustomStation = {
    title: string;
    description: string;
    anchorIdea: string;
}

export function CreatePalaceDialog({
  isOpen,
  onOpenChange,
  onCreatePalace,
}: CreatePalaceDialogProps) {
  const [step, setStep] = useState(1);
  const [creationType, setCreationType] = useState<'custom' | 'template' | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<PalaceTemplate | null>(null);
  const [palaceName, setPalaceName] = useState('');
  const [customStations, setCustomStations] = useState<CustomStation[]>([{ title: '', description: '', anchorIdea: ''}]);

  const handleSelectCreationType = (type: 'custom' | 'template') => {
    setCreationType(type);
    setStep(2);
  };
  
  const handleTemplateSelect = (value: string) => {
    let template;
    if (value === 'Home') {
      template = homePalaceTemplates[Math.floor(Math.random() * homePalaceTemplates.length)];
    } else {
      template = palaceTemplates.find((t) => t.type === value);
    }
    
    if (template) {
      setSelectedTemplate(template);
      setPalaceName(template.name);
      setStep(3);
    }
  };
  
  const handleTemplateCreate = () => {
    if (selectedTemplate) {
        const fullDescription = selectedTemplate.stations.map(s => `${s.title}\n\n${s.description}\n\nAnchor Idea: ${s.anchorIdea}`).join('\n\n\n');
        onCreatePalace({
            name: palaceName,
            description: fullDescription,
            stations: selectedTemplate.stations.length,
            type: selectedTemplate.type
        });
        resetAndClose();
    }
  }

  const handleCustomCreate = () => {
      const fullDescription = customStations.map(s => `${s.title}\n\n${s.description}\n\nAnchor Idea: ${s.anchorIdea}`).join('\n\n\n');
      onCreatePalace({
          name: palaceName,
          description: fullDescription,
          stations: customStations.length,
          type: 'Custom'
      });
      resetAndClose();
  }

  const resetAndClose = () => {
    setStep(1);
    setCreationType(null);
    setSelectedTemplate(null);
    setPalaceName('');
    setCustomStations([{ title: '', description: '', anchorIdea: ''}]);
    onOpenChange(false);
  }

  const goBack = () => {
      if (step === 3) {
          setStep(2);
          setSelectedTemplate(null);
          setPalaceName('');
      } else if (step === 2) {
          setStep(1);
          setCreationType(null);
      }
  }

  const handleStationChange = (index: number, field: keyof CustomStation, value: string) => {
    const newStations = [...customStations];
    newStations[index][field] = value;
    setCustomStations(newStations);
  };

  const addStation = () => {
    setCustomStations([...customStations, { title: '', description: '', anchorIdea: '' }]);
  };

  const removeStation = (index: number) => {
    const newStations = customStations.filter((_, i) => i !== index);
    setCustomStations(newStations);
  };

  const isCustomPalaceValid = palaceName && customStations.every(s => s.title && s.description && s.anchorIdea);

  const allTemplates = [
      ...palaceTemplates.filter(t => t.type === 'Home'),
      ...palaceTemplates.filter(t => t.type !== 'Home')
  ];
  
  const displayTemplates = [
    palaceTemplates.find(t => t.type === 'Home'),
    ...palaceTemplates.filter(t => !['Home'].includes(t.type))
  ].filter(Boolean) as (PalaceTemplate & {icon: any})[];


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:max-w-2xl max-h-[90vh] flex flex-col" onPointerDownOutside={(e) => e.preventDefault()} onEscapeKeyDown={resetAndClose}>
        {step === 1 && (
            <>
                <DialogHeader>
                    <DialogTitle>Create New Memory Palace</DialogTitle>
                    <DialogDescription>
                        How would you like to build your palace?
                    </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                    <Button
                        variant="outline"
                        className="h-32 flex-col gap-2"
                        onClick={() => handleSelectCreationType('custom')}
                    >
                        <Pencil className="h-8 w-8" />
                        <span>Create a Custom Palace</span>
                    </Button>
                    <Button
                        variant="outline"
                        className="h-32 flex-col gap-2"
                        onClick={() => handleSelectCreationType('template')}
                    >
                        <LayoutGrid className="h-8 w-8" />
                        <span>Generate from a Template</span>
                    </Button>
                </div>
            </>
        )}
        {step === 2 && creationType === 'template' && (
            <>
                <DialogHeader>
                    <DialogTitle>Select a Template</DialogTitle>
                    <DialogDescription>
                        Choose a template to generate a new mental space.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4">
                    {displayTemplates.map((template) => {
                       const Icon = template.icon;
                       if (!Icon) return null;
                       return (
                            <Button
                                key={template.type}
                                variant="outline"
                                className="h-24 flex-col gap-2"
                                onClick={() => handleTemplateSelect(template.type)}
                            >
                                <Icon className="h-8 w-8" />
                                <span>{template.type}</span>
                            </Button>
                       )
                    })}
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={goBack}>Back</Button>
                </DialogFooter>
            </>
        )}
        {step === 2 && creationType === 'custom' && (
             <>
                <DialogHeader>
                    <DialogTitle>Create a Custom Palace</DialogTitle>
                    <DialogDescription>
                        Define your own palace. Provide a name and list your stations below.
                    </DialogDescription>
                </DialogHeader>
                <div className='space-y-4 py-4'>
                    <div className='space-y-2'>
                        <Label htmlFor="palace-name-custom">Palace Name</Label>
                        <Input id="palace-name-custom" value={palaceName} onChange={(e) => setPalaceName(e.target.value)} placeholder="e.g., My University Campus" />
                    </div>

                    <Label>Stations</Label>
                    <ScrollArea className="h-72 rounded-md border p-4">
                        <div className="space-y-6">
                            {customStations.map((station, index) => (
                                <div key={index} className="space-y-3 p-4 rounded-md border bg-secondary/50 relative">
                                    <div className='flex justify-between items-center'>
                                        <p className="font-semibold text-primary">Station {index + 1}</p>
                                        {customStations.length > 1 && (
                                            <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => removeStation(index)}>
                                                <Trash2 className="h-4 w-4" />
                                                <span className="sr-only">Remove station</span>
                                            </Button>
                                        )}
                                    </div>
                                    <div className='space-y-2'>
                                        <Label htmlFor={`station-title-${index}`}>Title</Label>
                                        <Input id={`station-title-${index}`} value={station.title} onChange={(e) => handleStationChange(index, 'title', e.target.value)} placeholder="e.g., Main Entrance" />
                                    </div>
                                    <div className='space-y-2'>
                                         <Label htmlFor={`station-desc-${index}`}>Description</Label>
                                         <Textarea id={`station-desc-${index}`} value={station.description} onChange={(e) => handleStationChange(index, 'description', e.target.value)} placeholder="Describe the location..." />
                                    </div>
                                    <div className='space-y-2'>
                                         <Label htmlFor={`station-anchor-${index}`}>Anchor Idea</Label>
                                         <Input id={`station-anchor-${index}`} value={station.anchorIdea} onChange={(e) => handleStationChange(index, 'anchorIdea', e.target.value)} placeholder="e.g., The large oak doors" />
                                    </div>
                                </div>
                            ))}
                            <Button variant="outline" onClick={addStation} className="w-full">
                                <PlusCircle className="mr-2" /> Add Station
                            </Button>
                        </div>
                    </ScrollArea>
                </div>
                 <DialogFooter>
                    <Button variant="ghost" onClick={goBack}>Back</Button>
                    <Button onClick={handleCustomCreate} disabled={!isCustomPalaceValid}>Create Palace</Button>
                </DialogFooter>
            </>
        )}
        {step === 3 && selectedTemplate && (
            <>
                <DialogHeader>
                    <DialogTitle>Generated: {selectedTemplate.name}</DialogTitle>
                    <DialogDescription>
                        Review the generated stations for your new palace. You can rename it before creating.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className='space-y-2'>
                        <Label htmlFor="palace-name-template">Palace Name</Label>
                        <Input id="palace-name-template" value={palaceName} onChange={(e) => setPalaceName(e.target.value)} />
                    </div>
                    <ScrollArea className="h-72 rounded-md border p-4">
                        <div className="space-y-6">
                        {selectedTemplate.stations.map((station, index) => (
                            <div key={index}>
                                <h4 className="font-semibold text-primary">{station.title}</h4>
                                <p className="text-sm text-muted-foreground mt-1">{station.description}</p>
                                <p className="text-xs italic text-muted-foreground/80 mt-2">
                                    <strong>Anchor Idea:</strong> {station.anchorIdea}
                                </p>
                            </div>
                        ))}
                        </div>
                    </ScrollArea>
                </div>
                 <DialogFooter>
                    <Button variant="ghost" onClick={goBack}>Back</Button>
                    <Button onClick={handleTemplateCreate}>Create Palace</Button>
                </DialogFooter>
            </>
        )}
      </DialogContent>
    </Dialog>
  );
}
