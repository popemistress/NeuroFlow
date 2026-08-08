
import { Header } from '@/components/layout/header';
import { MatterportTool } from '@/components/matterport-tool';

export default function MatterportPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Virtual Palaces" />
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <MatterportTool />
      </main>
    </div>
  );
}
