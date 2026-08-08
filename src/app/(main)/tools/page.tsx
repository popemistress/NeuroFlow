
import { Header } from '@/components/layout/header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlphaCodeTest } from '@/components/alpha-code-test';
import { MatterportTool } from '@/components/matterport-tool';
import { ImageGeneratorTool } from '@/components/image-generator-tool';
import { MemorizationSkillTest } from '@/components/memorization-skill-test';
import { MnemonicGeneratorTool } from '@/components/mnemonic-generator-tool';

export default function ToolsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Tools" />
      <main className="flex flex-1 flex-col p-4 md:p-8">
        <Tabs defaultValue="skill-test" className="flex-1">
          <TabsList className="grid w-full grid-cols-1 md:w-auto md:grid-cols-5">
            <TabsTrigger value="skill-test">Skills Test</TabsTrigger>
            <TabsTrigger value="testing">Alpha Code Testing</TabsTrigger>
            <TabsTrigger value="matterport">Virtual Palaces</TabsTrigger>
            <TabsTrigger value="mnemonic-generator">Mnemonic Generator</TabsTrigger>
            <TabsTrigger value="image-generator">Image Generator</TabsTrigger>
          </TabsList>
          <TabsContent value="skill-test" className="mt-6">
            <MemorizationSkillTest />
          </TabsContent>
          <TabsContent value="testing" className="mt-6">
            <AlphaCodeTest />
          </TabsContent>
          <TabsContent value="matterport" className="mt-6">
            <MatterportTool />
          </TabsContent>
          <TabsContent value="mnemonic-generator" className="mt-6">
            <MnemonicGeneratorTool />
          </TabsContent>
          <TabsContent value="image-generator" className="mt-6">
            <ImageGeneratorTool />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
