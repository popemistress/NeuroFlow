
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function MemoryPalaceMethodPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="The Memory Palace" />
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 mb-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight font-headline">The Memory Palace (Method of Loci)</h2>
              <p className="text-muted-foreground mt-1">
                A foundational technique for building Memory Palaces.
              </p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Historical Roots and Core Principle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Ancient Origins:</strong> Attributed to Simonides of Ceos (c. 546-468 BCE), who recalled guests of a collapsed hall by associating them with their seating locations.</li>
                <li><strong>Leveraging Natural Associations:</strong> The method uses the brain's natural memory of familiar places. Connections between objects in a familiar setting (like your home) are already formed and don't require new memorization.</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle className="font-headline">Constructing a Memory Palace Journey</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>Define a Sequence:</strong> Choose a familiar place and define a consistent sequence of rooms or areas (e.g., corridor, then bathroom, then kitchen).</li>
                    <li><strong>Establish "Stations" (Loci):</strong> Within each room, identify distinct objects to serve as "stations" where you will store information.</li>
                    <li><strong>Linear and Consistent Path:</strong> The mental journey must be simple, linear, and reflect a real-world path (e.g., clockwise around a room).</li>
                    <li><strong>Avoid Crossing Paths:</strong> Do not create a path that doubles back on itself, as this can cause confusion.</li>
                    <li><strong>Predetermination:</strong> Chart out your memory locations and all their stations in advance. Do not improvise.</li>
                </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Characteristics of Support Images (Stations)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>Uniqueness:</strong> Every station in your Memory Palace system must be unique.</li>
                    <li><strong>Well-Fixed Sequence:</strong> The sequence of stations must be firmly established through mental repetitions or "walk-throughs."</li>
                    <li><strong>Vividness:</strong> All images should be imagined as large, three-dimensional, in color, and highly detailed to make the Memory Palace more "magnetic."</li>
                </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Purpose and Applications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>Foundation for Support Image Systems:</strong> Memory Palace images act as the first level or "parent directory" for storing more detailed information.</li>
                    <li><strong>Memorizing Sequences:</strong> Information (lists, numbers, etc.) can be "recorded" onto the individual stations in your journey.</li>
                    <li><strong>Temporary and Long-Term Memorization:</strong> Palaces can be reused for temporary tasks, or information can be fixed long-term through active rehearsal (Recall Rehearsal).</li>
                    <li><strong>Reusability:</strong> Memory Palaces can be effectively reused multiple times once the method is mastered.</li>
                </ul>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle className="font-headline">Integration with Other Techniques</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>Multi-Level Systems:</strong> Combine with techniques like "Singling out image parts" to expand a palace (e.g., 100 stations with 5 sub-images each creates 500 support images).</li>
                    <li><strong>Information Blocks:</strong> Group similar data (like a list of phone numbers) and attach the entire block to a single station.</li>
                    <li><strong>Alpha Codes:</strong> Connect pre-assigned visual codes (for numbers, letters, etc.) to your Memory Palace stations, not to each other, for precise, long-term recall.</li>
                </ul>
            </CardContent>
          </Card>

            <Card>
            <CardHeader>
              <CardTitle className="font-headline">Practice and Training</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Mentally walk through familiar locations, selecting unique objects as stations.</li>
                    <li>Regularly review the sequence of these stations until it becomes automatic.</li>
                    <li>Attach various types of information to these stations as practice.</li>
                    <li>Enhance vividness by concentrating on sensory details like colors, lighting, and textures.</li>
                    <li>Consider drawing your Memory Palaces and keeping a record of stations when starting out.</li>
                </ul>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
