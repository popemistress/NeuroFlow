
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Map, Building2, ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

type Palace = {
  id: number;
  name: string;
  stations: number;
  description: string;
  imgSrc: string;
  imgHint: string;
  type: string;
};

const getPalacesFromStorage = (): Palace[] => {
  if (typeof window === 'undefined') return [];
  const storedPalaces = localStorage.getItem('memoryPalaces');
  return storedPalaces ? JSON.parse(storedPalaces) : [];
};

export default function PalaceDetailPage() {
  const params = useParams();
  const id = params.id;
  const [palace, setPalace] = useState<Palace | null | undefined>(undefined);

  useEffect(() => {
    if (id) {
      const palaces = getPalacesFromStorage();
      const foundPalace = palaces.find(p => p.id.toString() === id);
      setPalace(foundPalace || null);
    }
  }, [id]);

  if (palace === undefined) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <Header title="Loading Palace..." />
            <main className="flex-1 p-4 md:p-8">
                <Skeleton className="h-96 w-full" />
            </main>
        </div>
    )
  }

  if (palace === null) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <Header title="Palace Not Found" />
        <main className="flex-1 p-4 md:p-8 flex items-center justify-center text-center">
            <div>
                <h2 className="text-2xl font-bold">Memory Palace Not Found</h2>
                <p className="text-muted-foreground mt-2">The palace you are looking for does not exist or has been deleted.</p>
                <Button asChild className="mt-4">
                    <Link href="/tools"><ArrowLeft /> Back to Palaces</Link>
                </Button>
            </div>
        </main>
      </div>
    );
  }

  const stations = palace.description.split('\n\n\n').map(stationText => {
      const [title, description, anchor] = stationText.split('\n\n');
      return {
          title: title,
          description: description,
          anchorIdea: anchor?.replace('Anchor Idea: ', '')
      }
  })

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title={palace.name} />
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <Button asChild variant="outline">
                    <Link href="/tools"><ArrowLeft /> Back to All Palaces</Link>
                </Button>
            </div>

            <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden mb-8">
                <Image
                    src={palace.imgSrc}
                    alt={palace.name}
                    fill
                    className="object-cover"
                    data-ai-hint={palace.imgHint}
                    sizes="100vw"
                />
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Type</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{palace.type}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Stations</CardTitle>
                        <Map className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{palace.stations}</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Stations Walkthrough</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {stations.map((station, index) => (
                        <div key={index}>
                            <h3 className="font-semibold text-primary text-lg">{station.title}</h3>
                            <p className="text-muted-foreground mt-1">{station.description}</p>
                            {station.anchorIdea && 
                                <p className="text-xs italic text-muted-foreground/80 mt-2">
                                    <strong>Anchor Idea:</strong> {station.anchorIdea}
                                </p>
                            }
                            {index < stations.length - 1 && <Separator className="mt-6" />}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
