'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, Download, Image as ImageIcon, Coins } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

interface Credits {
  freeCredits: number;
  paidCredits: number;
  totalCredits: number;
  totalGenerated?: number;
}

interface CreditPackage {
  id: string;
  name: string;
  price: number;
  credits: number;
  popular: boolean;
  notes?: string;
}

export function ImageGeneratorTool() {
  const [prompt, setPrompt] = useState('');
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [isLoadingCredits, setIsLoadingCredits] = useState(true);
  const [isPurchaseDialogOpen, setIsPurchaseDialogOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('1024x1024');
  const [selectedStyle, setSelectedStyle] = useState('realistic_image');
  const [numberOfImages, setNumberOfImages] = useState(1);
  const [creditPackages, setCreditPackages] = useState<CreditPackage[]>([]);
  const { toast } = useToast();

  // Fetch credits and pricing on component mount
  useEffect(() => {
    fetchCredits();
    fetchPricingConfig();
  }, []);

  const fetchCredits = async () => {
    try {
      const response = await fetch('/api/credits');
      if (response.ok) {
        const data = await response.json();
        setCredits(data);
      }
    } catch (error) {
      console.error('Error fetching credits:', error);
    } finally {
      setIsLoadingCredits(false);
    }
  };

  const fetchPricingConfig = async () => {
    try {
      const response = await fetch('/pricing-config.json');
      if (response.ok) {
        const data = await response.json();
        setCreditPackages(data.addons);
      }
    } catch (error) {
      console.error('Error fetching pricing config:', error);
      // Fallback to default packages
      setCreditPackages([
        { id: 'credit_pack_pro', name: 'Pro Pack - 500 Credits', price: 4.99, credits: 500, popular: true },
        { id: 'credit_pack_creator', name: 'Creator Pack - 2,000 Credits', price: 9.99, credits: 2000, popular: false },
        { id: 'credit_pack_business', name: 'Business Pack - 5,000 Credits', price: 19.99, credits: 5000, popular: false },
      ]);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a description for your image.',
      });
      return;
    }

    if (credits && credits.totalCredits < numberOfImages) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Credits',
        description: `You need ${numberOfImages} credit${numberOfImages > 1 ? 's' : ''} to generate ${numberOfImages} image${numberOfImages > 1 ? 's' : ''}. You have ${credits.totalCredits} credit${credits.totalCredits !== 1 ? 's' : ''}.`,
      });
      setIsPurchaseDialogOpen(true);
      return;
    }

    setIsGenerating(true);
    setGeneratedImages([]);

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt,
          size: selectedSize,
          style: selectedStyle,
          n: numberOfImages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 402) {
          // Insufficient credits
          setIsPurchaseDialogOpen(true);
        }
        throw new Error(data.message || data.error || 'Failed to generate image');
      }

      // Handle multiple images
      const images = data.imageUrls || [data.imageUrl];
      setGeneratedImages(images);
      
      // Update credits
      if (data.credits) {
        setCredits({
          freeCredits: data.credits.freeCredits,
          paidCredits: data.credits.paidCredits,
          totalCredits: data.credits.total,
        });
      }
      
      toast({
        title: `${numberOfImages} Image${numberOfImages > 1 ? 's' : ''} Generated!`,
        description: `Your image${numberOfImages > 1 ? 's have' : ' has'} been created. ${data.credits.total} credits remaining.`,
      });
    } catch (error: any) {
      console.error('Error generating image:', error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: error.message || 'Failed to generate image. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async (imageUrl: string, index: number) => {
    if (!imageUrl) {return;}

    try {
      // Fetch the image as a blob to avoid CORS issues
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      // Create a blob URL
      const blobUrl = window.URL.createObjectURL(blob);
      
      // Create and trigger download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `ai-generated-image-${index + 1}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      
      toast({
        title: 'Download Started',
        description: 'Your image is being downloaded.',
      });
    } catch (error) {
      console.error('Download error:', error);
      toast({
        variant: 'destructive',
        title: 'Download Failed',
        description: 'Could not download the image. Please try right-clicking and saving instead.',
      });
    }
  };

  return (
    <>
      <div className="flex flex-col items-start justify-between gap-4 border-b pb-6 mb-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">AI Image Generator</h2>
          <p className="text-muted-foreground mt-1">
            Create stunning images from text descriptions using AI technology.
          </p>
        </div>
        <Card className="w-full md:w-auto">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Coins className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Your Credits</p>
                {isLoadingCredits ? (
                  <p className="text-xs text-muted-foreground">Loading...</p>
                ) : credits ? (
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold">{credits.totalCredits}</p>
                    <div className="flex gap-1">
                      {credits.freeCredits > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {credits.freeCredits} free
                        </Badge>
                      )}
                      {credits.paidCredits > 0 && (
                        <Badge variant="default" className="text-xs">
                          {credits.paidCredits} paid
                        </Badge>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">Error loading</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Describe Your Image
            </CardTitle>
            <CardDescription>
              Enter a detailed description of the image you want to create
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="e.g., A serene mountain landscape at sunset with a crystal clear lake reflecting the orange and pink sky, surrounded by pine trees..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={6}
              className="resize-none"
            />
            
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Number of Images</label>
                <Select value={numberOfImages.toString()} onValueChange={(val) => setNumberOfImages(parseInt(val))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Image (1 credit)</SelectItem>
                    <SelectItem value="2">2 Images (2 credits)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Image Size</label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1024x1024">Square (1024x1024)</SelectItem>
                    <SelectItem value="1536x1024">Landscape (1536x1024)</SelectItem>
                    <SelectItem value="1024x1536">Portrait (1024x1536)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Art Style</label>
                <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="realistic_image">Realistic Image</SelectItem>
                    <SelectItem value="digital_illustration">Digital Illustration</SelectItem>
                    <SelectItem value="vector_illustration">Vector Illustration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">💡 Tips for better results:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Be specific and descriptive</li>
                <li>Include details about style, colors, and mood</li>
                <li>Mention lighting and atmosphere</li>
                <li>Specify the subject and composition</li>
              </ul>
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={isGenerating || !prompt.trim()}
              className="w-full"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Image
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-primary" />
              Generated Image{generatedImages.length > 1 ? 's' : ''}
            </CardTitle>
            <CardDescription>
              Your AI-generated image{generatedImages.length > 1 ? 's' : ''} will appear here
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center h-[400px] bg-secondary/50 rounded-lg border-2 border-dashed">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-sm text-muted-foreground">Creating your image{numberOfImages > 1 ? 's' : ''}...</p>
                <p className="text-xs text-muted-foreground mt-2">This may take 10-30 seconds</p>
              </div>
            ) : generatedImages.length > 0 ? (
              <div className="space-y-4">
                <div className={`grid gap-4 ${generatedImages.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {generatedImages.map((imageUrl, index) => (
                    <div key={index} className="space-y-2">
                      <div className="relative rounded-lg overflow-hidden border">
                        <img
                          src={imageUrl}
                          alt={`Generated image ${index + 1}`}
                          className="w-full h-auto"
                        />
                      </div>
                      <Button 
                        onClick={() => handleDownload(imageUrl, index)}
                        variant="outline"
                        className="w-full"
                        size="sm"
                      >
                        <Download className="h-4 w-4" />
                        Download Image {generatedImages.length > 1 ? `${index + 1}` : ''}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] bg-secondary/50 rounded-lg border-2 border-dashed">
                <ImageIcon className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">No images generated yet</p>
                <p className="text-xs text-muted-foreground mt-2">Enter a prompt and click Generate</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      {/* Example Prompts */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Example Prompts</CardTitle>
          <CardDescription>Click any example to use it</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'A futuristic cityscape at night with neon lights and flying cars',
              'A cozy coffee shop interior with warm lighting and plants',
              'An ancient library filled with magical floating books',
              'A peaceful zen garden with cherry blossoms and a koi pond',
              'A steampunk airship sailing through clouds at sunset',
              'A mystical forest with glowing mushrooms and fireflies',
            ].map((example, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto text-left justify-start p-3"
                onClick={() => setPrompt(example)}
              >
                <span className="text-sm line-clamp-2">{example}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Purchase Credits Dialog */}
      <Dialog open={isPurchaseDialogOpen} onOpenChange={setIsPurchaseDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Purchase Credits</DialogTitle>
            <DialogDescription>
              Choose a credit package to continue generating images
            </DialogDescription>
          </DialogHeader>
          <PayPalScriptProvider
            options={{
              clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '',
              currency: 'USD',
              disableFunding: 'paylater,credit',
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2 py-4">
              {creditPackages.map((pkg) => (
                <Card key={pkg.id} className={pkg.popular ? 'border-primary' : ''}>
                  <CardHeader>
                    {pkg.popular && (
                      <Badge className="w-fit mb-2">Most Popular</Badge>
                    )}
                    <CardTitle className="text-xl">{pkg.name}</CardTitle>
                    <CardDescription>
                      <span className="text-2xl font-bold text-foreground">${pkg.price}</span>
                      {pkg.notes && (
                        <p className="text-xs mt-1">{pkg.notes}</p>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <PayPalButtons
                      style={{ layout: 'vertical', label: 'pay' }}
                      createOrder={async () => {
                        const response = await fetch('/api/paypal/create-credits-order', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            credits: pkg.credits,
                            price: pkg.price,
                          }),
                        });
                        const data = await response.json();
                        return data.id;
                      }}
                      onApprove={async (data) => {
                        const response = await fetch('/api/paypal/capture-credits-order', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ orderId: data.orderID }),
                        });
                        const result = await response.json();
                        
                        if (result.success) {
                          // Update credits display
                          setCredits({
                            freeCredits: result.credits.freeCredits,
                            paidCredits: result.credits.paidCredits,
                            totalCredits: result.credits.totalCredits,
                          });
                          
                          setIsPurchaseDialogOpen(false);
                          
                          toast({
                            title: 'Credits Added!',
                            description: `Successfully added ${result.credits.added} credits to your account.`,
                          });
                        } else {
                          toast({
                            variant: 'destructive',
                            title: 'Purchase Failed',
                            description: result.error || 'Failed to process payment.',
                          });
                        }
                      }}
                      onError={(err) => {
                        console.error('PayPal error:', err);
                        toast({
                          variant: 'destructive',
                          title: 'Payment Error',
                          description: 'An error occurred during payment. Please try again.',
                        });
                      }}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </PayPalScriptProvider>
        </DialogContent>
      </Dialog>
    </>
  );
}
