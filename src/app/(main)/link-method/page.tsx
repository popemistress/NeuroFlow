
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function LinkMethodPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Link Method" />
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 mb-8 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight font-headline">The Link Method</h2>
              <p className="text-muted-foreground mt-1">
                Linking visual images in a sequence using The NeuroFlow System (NFS).
              </p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Core Principle and Mechanism</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Pair-wise Connection:</strong> Images are always connected in pairs. At any given moment, only two visual images can be connected in your imagination.</li>
                <li><strong>Image Distinction:</strong> In each pair, the first and second images must be clearly distinguished.</li>
                <li><strong>Positional Rules:</strong> The second image of a pair is typically placed either above the first one, penetrates it, or is situated to its right.</li>
                <li><strong>Contact and Size:</strong> The images in a pair are generally approximately the same large size and must be in contact with each other. Even if objects differ greatly in real-life size (e.g., an ant and a plane), they must be imagined as the same large size.</li>
                <li><strong>Fixation Time:</strong> To create a connection, the connected images should be fixed in the imagination for about six seconds. During this time, it's crucial to concentrate on only these two images.</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle className="font-headline">Characteristics of Images</CardTitle>
                <CardDescription>For effective memorization, all visual images must adhere to specific requirements:</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>Large:</strong> Images should be visualized as large, filling the imagination space.</li>
                    <li><strong>Three-dimensional:</strong> They should have volume, like holographic or 3D images, allowing them to be turned and examined from different angles.</li>
                    <li><strong>In Color:</strong> Images must be imagined in color (e.g., a green leaf, dark brown tree).</li>
                    <li><strong>Detailed:</strong> Images need to be as detailed as possible. The detail is considered the most important aspect.</li>
                </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Purpose and Use Cases</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  The 'Link method' is primarily used for:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Forming short sequences of support images.</li>
                    <li>Training exercises where long-term preservation is not the goal.</li>
                    <li>Memorizing lists of unassociated words.</li>
                    <li>Linking sequences of alpha codes during training.</li>
                    <li>Memorizing images representing anecdotes or text concepts.</li>
                    <li>Fixing short fragments of factographical information.</li>
                </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Limitations and Important Considerations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong>"Connection Erasure Effect":</strong> Long sequences can deconstruct over time, with intermediate links being lost.</li>
                    <li><strong>Repeating Elements:</strong> Not suitable for sequences with frequently repeated elements, as it can lead to confusion.</li>
                    <li><strong>Alpha Code Isolation:</strong> For important information like phone numbers, alpha codes should be "isolated" by connecting them to an association base, not to each other.</li>
                    <li><strong>Inner Speech Suppression:</strong> Avoid mentally naming the images; focus on visually seeing the connection to increase processing speed.</li>
                </ul>
            </CardContent>
          </Card>

        </div>
      </main>
    </div>
  );
}
