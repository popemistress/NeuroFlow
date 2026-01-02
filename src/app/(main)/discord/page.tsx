'use client';

import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageSquare, Users, Zap, BookOpen, ExternalLink } from 'lucide-react';

export default function DiscordPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Discord Server" />
      <main className="flex flex-1 flex-col gap-8 p-4 md:p-8">
        <div className="mx-auto w-full max-w-4xl space-y-8">
          {/* Main Card */}
          <Card className="shadow-2xl">
            <CardHeader>
              <div className="flex items-center gap-3">
                <MessageSquare className="h-10 w-10 text-primary" />
                <div>
                  <CardTitle className="font-headline text-3xl">Join Our Discord Community</CardTitle>
                  <CardDescription className="mt-2">
                    Connect with fellow memory enthusiasts, share tips, and get support
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                Our Discord server is the perfect place to connect with other NeuroFlow System students, 
                share your progress, ask questions, and participate in memory challenges. Whether you're 
                just starting out or you're an advanced practitioner, you'll find a welcoming community 
                ready to help you on your memory journey.
              </p>

              <div className="flex justify-center py-4">
                <Button size="lg" className="gap-2" asChild>
                  <a href="https://discord.gg/your-invite-link" target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="h-5 w-5" />
                    Join Discord Server
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  <CardTitle>Community Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get help from experienced members, share your achievements, and learn from others' 
                  experiences. Our community is active and supportive.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Zap className="h-6 w-6 text-primary" />
                  <CardTitle>Memory Challenges</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Participate in weekly memory challenges, compete with other members, and push 
                  your skills to the next level with fun competitions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <CardTitle>Study Groups</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Join or create study groups focused on specific techniques or goals. Practice 
                  together and hold each other accountable.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  <CardTitle>Direct Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get quick answers to your questions, troubleshoot issues, and receive guidance 
                  from both community members and instructors.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Guidelines Card */}
          <Card>
            <CardHeader>
              <CardTitle>Community Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>Be respectful and supportive of all members</li>
                <li>Share your knowledge and help others learn</li>
                <li>Keep discussions relevant to memory techniques and the NeuroFlow System</li>
                <li>No spam, self-promotion, or off-topic content</li>
                <li>Follow Discord's Terms of Service and Community Guidelines</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
