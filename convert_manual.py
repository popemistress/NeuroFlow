#!/usr/bin/env python3
"""Convert test.txt to React component format"""

with open('test.txt', 'r') as f:
    content = f.read()

# Split into lines
lines = content.split('\n')

# Start building the component
output = """import { Header } from '@/components/layout/header';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Brain, Lightbulb, Target, Zap } from 'lucide-react';

export default function ManualPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="The Manual" />
      <main className="flex-1 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="mx-auto max-w-4xl">
            {/* Hero Section */}
            <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="h-10 w-10 text-primary" />
                  <h1 className="font-headline text-4xl font-bold">The NeuroFlow System Manual</h1>
                </div>
                <p className="text-lg text-muted-foreground">
                  Your complete guide to mastering memory and unlocking your brain&apos;s full potential
                </p>
              </CardContent>
            </Card>

            {/* Main Content */}
            <Card className="prose prose-invert prose-headings:font-headline prose-headings:text-primary prose-p:text-foreground/90 prose-li:text-foreground/90 prose-strong:text-foreground prose-blockquote:border-primary prose-blockquote:text-muted-foreground max-w-none">
              <CardContent className="p-8 md:p-12">
"""

# Process content
in_list = False
in_ordered_list = False

for line in lines:
    line = line.rstrip()
    
    # Skip empty lines at start
    if not line and not output.endswith('</p>\n'):
        continue
    
    # Escape special characters
    line = line.replace("'", "&apos;")
    line = line.replace('"', '&quot;')
    
    # Headers
    if line.startswith('Part '):
        output += f'\n                <Separator className="my-8" />\n'
        output += f'                <h2 className="flex items-center gap-2 mt-8"><Target className="h-6 w-6" />{line}</h2>\n'
    elif line.endswith(':') and len(line) < 50 and line[0].isupper():
        output += f'                <h3 className="flex items-center gap-2"><Lightbulb className="h-5 w-5" />{line}</h3>\n'
    # Regular paragraphs
    elif line and not line.startswith('  '):
        output += f'                <p>{line}</p>\n'
    
    # Simple list items (for now, keeping it simple)
    elif line.startswith('  ') and line.strip():
        output += f'                <p className="ml-4">{line.strip()}</p>\n'

output += """
              </CardContent>
            </Card>

            {/* Footer CTA */}
            <Card className="mt-8 border-primary/20 bg-gradient-to-br from-accent/5 to-primary/5">
              <CardContent className="p-6 text-center">
                <Zap className="h-8 w-8 text-primary mx-auto mb-3" />
                <h3 className="font-headline text-xl font-semibold mb-2">Ready to Begin?</h3>
                <p className="text-muted-foreground">
                  Start your journey with the lessons and build your phenomenal memory today.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
"""

with open('manual_output.tsx', 'w') as f:
    f.write(output)

print("Conversion complete! Check manual_output.tsx")
