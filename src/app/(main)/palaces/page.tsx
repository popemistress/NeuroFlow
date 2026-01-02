
import { Header } from '@/components/layout/header';
import { MemoryPalacesTool } from '@/components/memory-palaces-tool';

export default function PalacesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="My Memory Palaces" />
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <MemoryPalacesTool />
      </main>
    </div>
  );
}
