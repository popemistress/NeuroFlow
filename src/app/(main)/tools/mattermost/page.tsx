
import { Header } from '@/components/layout/header';
import { MattermostTool } from '@/components/mattermost-tool';

export default function MattermostPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Virtual Palaces" />
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <MattermostTool />
      </main>
    </div>
  );
}
