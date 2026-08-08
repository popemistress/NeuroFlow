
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
  imgSrc?: string;
  type?: string;
};

export default function PalaceDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [palace, setPalace] = useState<Palace | null | undefined>(undefined);

  useEffect(() => {
    if (!id) {return;}
    (async () => {
      try {
        const response = await fetch(`/api/palaces/${id}`);
        if (response.ok) {
          const data = await response.json();
          setPalace(data.palace);
        } else {
          setPalace(null);
        }
      } catch {
        setPalace(null);
      }
    })();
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
                    <Link href="/palaces"><ArrowLeft /> Back to Palaces</Link>
                </Button>
            </div>
        </main>
      </div>
    );
  }

  const stations = palace.stations || [];

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title={palace.name} />
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <Button asChild variant="outline">
                    <Link href="/palaces"><ArrowLeft /> Back to All Palaces</Link>
                </Button>
            </div>

            {palace.imgSrc && (
              <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden mb-8">
                  <Image
                      src={palace.imgSrc}
                      alt={palace.name}
                      fill
                      className="object-cover"
                      sizes="100vw"
                  />
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-4 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Type</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{palace.type || 'Custom'}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Stations</CardTitle>
                        <Map className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stations.length}</div>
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
                            {station.imageUrl && (
                              <div className="relative h-40 w-full rounded-md overflow-hidden mb-3">
                                <Image src={station.imageUrl} alt={station.title} fill className="object-cover" sizes="100vw" />
                              </div>
                            )}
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
