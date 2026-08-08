'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, Coins } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getMagneticImage } from '@/app/actions';
import { BuyCreditsDialog, type CreditPackage } from '@/components/buy-credits-dialog';

interface Credits {
  freeCredits: number;
  paidCredits: number;
  totalCredits: number;
}

/**
 * AI-generated "magnetic image" mnemonic tool — turns a word/concept into a
 * vivid, multi-sensory image description (KAVE COGS) suitable for a memory
 * palace station. Backed by Ollama (see src/lib/ollama.ts + app/actions.ts)
 * and spends one AI credit per generation from the same credits balance
 * used by image generation elsewhere in the app.
 */
export function MnemonicGeneratorTool() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [isLoadingCredits, setIsLoadingCredits] = useState(true);
  const [packages, setPackages] = useState<CreditPackage[]>([]);
  const [isPurchaseDialogOpen, setIsPurchaseDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchCredits();
    fetchPackages();
  }, []);

  const fetchCredits = async () => {
    try {
      const response = await fetch('/api/credits');
      if (response.ok) {
        setCredits(await response.json());
      }
    } catch (error) {
      console.error('Error fetching credits:', error);
    } finally {
      setIsLoadingCredits(false);
    }
  };

  const fetchPackages = async () => {
    try {
      const response = await fetch('/api/credits/purchase');
      if (response.ok) {
        const data = await response.json();
        setPackages(data.packages || []);
      }
    } catch (error) {
      console.error('Error fetching credit packages:', error);
    }
  };

  const handleGenerate = async () => {
    if (!text.trim()) {return;}

    if (credits && credits.totalCredits < 1) {
      setIsPurchaseDialogOpen(true);
      return;
    }

    setIsGenerating(true);
    setResult(null);
    try {
      const response = await getMagneticImage(text.trim());
      if (response.success) {
        setResult(response.data ?? null);
        await fetchCredits();
      } else {
        if (response.error?.toLowerCase().includes('credit')) {
          setIsPurchaseDialogOpen(true);
        }
        toast({
          variant: 'destructive',
          title: 'Generation Failed',
          description: response.error || 'Failed to generate a magnetic image.',
        });
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> Magnetic Image Generator
            </CardTitle>
            <CardDescription>
              Turn a word or concept into a vivid, memorable image for your Memory Palace.
            </CardDescription>
          </div>
          <div className="text-right shrink-0">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Coins className="h-4 w-4" /> Credits
            </div>
            {isLoadingCredits ? (
              <Loader2 className="h-4 w-4 animate-spin ml-auto mt-1" />
            ) : (
              <p className="text-lg font-bold">{credits?.totalCredits ?? 0}</p>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Enter a word or concept, e.g. 'photosynthesis'"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
          />
          <div className="flex items-center gap-3">
            <Button onClick={handleGenerate} disabled={isGenerating || !text.trim()}>
              {isGenerating ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4 mr-2" />
              )}
              Generate (1 credit)
            </Button>
            <Button variant="outline" onClick={() => setIsPurchaseDialogOpen(true)}>
              Buy Credits
            </Button>
          </div>
          {result && (
            <div className="p-4 rounded-md bg-secondary/50 border text-sm whitespace-pre-wrap">
              {result}
            </div>
          )}
        </CardContent>
      </Card>

      <BuyCreditsDialog
        open={isPurchaseDialogOpen}
        onOpenChange={setIsPurchaseDialogOpen}
        packages={packages}
        onPurchased={setCredits}
        description="Choose a credit package to keep generating AI mnemonic images"
      />
    </>
  );
}
