'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Printer, Save } from 'lucide-react';

type Station = { location: string; supportImage: string; association: string };

const STORAGE_KEY = 'neuroflow-palace-worksheet';

function emptyStation(): Station {
  return { location: '', supportImage: '', association: '' };
}

export default function PalaceWorksheetPage() {
  const [palaceName, setPalaceName] = useState('');
  const [stations, setStations] = useState<Station[]>(
    Array.from({ length: 10 }, emptyStation)
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.palaceName) {setPalaceName(parsed.palaceName);}
        if (Array.isArray(parsed.stations) && parsed.stations.length) {setStations(parsed.stations);}
      }
    } catch {
      // ignore corrupt localStorage
    }
    setLoaded(true);
  }, []);

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ palaceName, stations }));
  }

  function updateStation(i: number, field: keyof Station, value: string) {
    setStations(prev => prev.map((s, idx) => (idx === i ? { ...s, [field]: value } : s)));
  }

  function addStation() {
    setStations(prev => [...prev, emptyStation()]);
  }

  function removeStation(i: number) {
    setStations(prev => prev.filter((_, idx) => idx !== i));
  }

  if (!loaded) {return null;}

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Palace Planning Worksheet" />
      <div className="container mx-auto max-w-4xl flex-1 p-4 md:p-8 space-y-6 print:p-0">
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle>Palace Planning Worksheet</CardTitle>
            <CardDescription>
              Plan a real memory palace before you memorize anything: walk your route in order, name each station, and note the support image and what you'll attach to it. Fill it in, then print it or save it locally in this browser.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button onClick={save}><Save className="h-4 w-4 mr-2" /> Save Locally</Button>
            <Button variant="outline" onClick={() => window.print()}><Printer className="h-4 w-4 mr-2" /> Print / Export PDF</Button>
          </CardContent>
        </Card>

        <div>
          <Label htmlFor="palace-name">Palace Name</Label>
          <Input
            id="palace-name"
            value={palaceName}
            onChange={e => setPalaceName(e.target.value)}
            placeholder="e.g. Childhood Home, Walk to School, Grandma's Kitchen"
            className="mt-1 text-lg font-semibold"
          />
        </div>

        <div className="space-y-4">
          {stations.map((station, i) => (
            <Card key={i}>
              <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-[auto_1fr_1fr_1fr_auto] gap-3 items-start">
                <div className="font-headline text-2xl font-bold text-primary w-8 text-center">{i + 1}</div>
                <div>
                  <Label className="text-xs text-muted-foreground">Location / Station</Label>
                  <Input
                    value={station.location}
                    onChange={e => updateStation(i, 'location', e.target.value)}
                    placeholder="e.g. Front door"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Support Image</Label>
                  <Input
                    value={station.supportImage}
                    onChange={e => updateStation(i, 'supportImage', e.target.value)}
                    placeholder="e.g. The doormat"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Association / Item to Recall</Label>
                  <Input
                    value={station.association}
                    onChange={e => updateStation(i, 'association', e.target.value)}
                    placeholder="What you'll attach here"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="print:hidden mt-4"
                  onClick={() => removeStation(i)}
                  aria-label="Remove station"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button variant="outline" onClick={addStation} className="print:hidden">
          <Plus className="h-4 w-4 mr-2" /> Add Station
        </Button>
      </div>
    </div>
  );
}
