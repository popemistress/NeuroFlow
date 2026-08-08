'use client';

import { Header } from '@/components/layout/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Building2, Map, Zap, Brain, Eye, Layers, Castle } from 'lucide-react';
import { LessonCompleteButton } from '@/components/lessons/lesson-complete-button';

const lessons = Array.from({ length: 1 }, (_, i) => i + 1);

export default function VirtualPalacesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Virtual Palaces" />
      <div className="container mx-auto max-w-7xl flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Vertical Navigation */}
          <aside className="w-full md:w-48 md:sticky top-20 self-start">
            <div className="border-l-2 border-primary pl-4">
              <h3 className="font-headline font-bold text-lg text-primary mb-4">Lessons</h3>
              <nav>
                <ul className="space-y-3">
                  <li key="overview">
                    <Link
                      href={`#overview`}
                      className="block text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      Overview
                    </Link>
                  </li>
                  <li key="intro">
                    <Link
                      href={`#introduction`}
                      className="block text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      Introduction
                    </Link>
                  </li>
                  {lessons.map(lessonNum => (
                    <li key={lessonNum}>
                      <Link
                        href={`#lesson-${lessonNum}`}
                        className="block text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                      >
                        Lesson {lessonNum}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Overview Section */}
            <section id="overview" className="scroll-mt-24 mb-16">
              <div className="bg-secondary/50 text-foreground relative overflow-hidden rounded-lg p-8">
                {/* Animated Background */}
                <motion.div
                  className="absolute top-0 right-0 w-96 h-96 bg-amber-500/20 rounded-full mix-blend-multiply filter blur-3xl"
                  animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500/20 rounded-full mix-blend-multiply filter blur-3xl"
                  animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
                  transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                />
                
                <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 flex items-center gap-3"
                  >
                    <motion.div
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Castle className="h-12 w-12 text-primary" />
                    </motion.div>
                    <h2 className="font-headline text-4xl font-bold text-primary">
                      Virtual Palaces: Technology-Enhanced Memory Architecture
                    </h2>
                  </motion.div>

                  <div className="space-y-8">
                    <Card className="border-l-4 border-primary bg-card/80 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-2">
                          <Sparkles className="h-6 w-6 text-primary" />
                          Matterport Virtual Tours: The Memory Palace Revolution
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-6 text-lg">
                          Virtual Palaces leverage cutting-edge Matterport technology to eliminate the hardest parts of building a Memory Palace network. Instead of relying on fuzzy memories of physical locations, you gain instant access to thousands of perfectly-charted, high-definition 3D environments—from the Washington National Cathedral to the Palace of Fine Arts—all available on demand.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          <motion.div 
                            className="text-center p-6 rounded-lg bg-primary/10 border border-primary/30"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Building2 className="h-12 w-12 mx-auto text-primary mb-3" />
                            <h4 className="font-semibold text-foreground mb-2">Infinite Locations</h4>
                            <p className="text-sm text-muted-foreground">Access thousands of pre-built palaces instantly—no brainstorming required.</p>
                          </motion.div>
                          <motion.div 
                            className="text-center p-6 rounded-lg bg-primary/10 border border-primary/30"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Map className="h-12 w-12 mx-auto text-primary mb-3" />
                            <h4 className="font-semibold text-foreground mb-2">Perfect Journeys</h4>
                            <p className="text-sm text-muted-foreground">Pre-charted paths that never cross—learn complex routes in minutes.</p>
                          </motion.div>
                          <motion.div 
                            className="text-center p-6 rounded-lg bg-primary/10 border border-primary/30"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Eye className="h-12 w-12 mx-auto text-primary mb-3" />
                            <h4 className="font-semibold text-foreground mb-2">Vivid Detail</h4>
                            <p className="text-sm text-muted-foreground">Photorealistic 3D models with dimensionally-accurate sensory details.</p>
                          </motion.div>
                          <motion.div 
                            className="text-center p-6 rounded-lg bg-primary/10 border border-primary/30"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Layers className="h-12 w-12 mx-auto text-primary mb-3" />
                            <h4 className="font-semibold text-foreground mb-2">Error-Free Review</h4>
                            <p className="text-sm text-muted-foreground">Walk the tour anytime for perfect recall reinforcement.</p>
                          </motion.div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-primary bg-card/80 backdrop-blur-sm">
                      <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-2">
                          <Zap className="h-6 w-6 text-primary" />
                          The Core Principle: Less to Remember = More You Can Remember
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-6">
                          Virtual Palaces are revolutionary because they eliminate almost all cognitive load with <strong className="text-foreground">building</strong> the palace, freeing your mental energy to focus solely on creating vivid associative-imagery.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <h5 className="font-semibold text-foreground mb-3">Traditional Method Requires:</h5>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-red-500 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-muted-foreground">Choose the location</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-red-500 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-muted-foreground">Remember the journey you designed</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-red-500 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-muted-foreground">Remember the stations you picked</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-red-500 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-muted-foreground">Remember the information you encoded</p>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <h5 className="font-semibold text-foreground mb-3">Virtual Palaces Method:</h5>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-green-500 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-muted-foreground"><strong className="text-foreground">Technology chooses</strong> the location</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-green-500 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-muted-foreground"><strong className="text-foreground">Technology remembers</strong> the journey</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-green-500 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-muted-foreground"><strong className="text-foreground">Technology remembers</strong> the stations</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                              <div>
                                <p className="text-sm text-foreground font-semibold">YOU focus only on creating imagery</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="bg-primary/10 border-2 border-primary/40 rounded-lg p-6"
                    >
                      <div className="flex items-start gap-4">
                        <Brain className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-lg text-foreground mb-2">Getting Started</h4>
                          <p className="text-muted-foreground mb-4">
                            Virtual Palaces remove the single biggest barrier to entry and make the entire system infinitely scalable.
                          </p>
                          <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                              <span className="text-primary">✓</span>
                              Instant access to Matterport's public gallery of locations
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="text-primary">✓</span>
                              Pre-charted journeys that eliminate design errors
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="text-primary">✓</span>
                              Photorealistic 3D environments for vivid mental imagery
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="text-primary">✓</span>
                              Error-free review system for perfect recall reinforcement
                            </li>
                            <li className="flex items-center gap-2">
                              <span className="text-primary">✓</span>
                              Create Virtual Palaces directly in the Tools section
                            </li>
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </section>

            {/* Introduction Section */}
            <section id="introduction" className="scroll-mt-24 mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="border-2 border-primary/30">
                  <CardHeader className="bg-primary/5">
                    <CardTitle className="font-headline text-3xl flex items-center gap-2">
                      <Castle className="h-8 w-8 text-primary" />
                      Introduction to Virtual Palaces
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="prose prose-lg max-w-none dark:prose-invert">
                      <p className="text-muted-foreground leading-relaxed">
                        Virtual Palaces isn't a new memory technique — it's a tool that speeds up the Memory Palace Method you already learned in Foundation Techniques. It uses Matterport's 3D virtual tour technology to remove the most tedious part of palace-building (choosing and memorizing a location) so you can spend your time on the part that actually builds recall: creating vivid associative imagery.
                      </p>
                      <p className="text-muted-foreground leading-relaxed mt-4">
                        Instead of spending mental energy brainstorming locations, designing journeys, and remembering station layouts, Virtual Palaces outsource these tasks to technology. This frees 100% of your cognitive resources to focus on what truly matters: creating vivid, action-filled associative-imagery for the information you want to learn.
                      </p>
                      <div className="mt-6 p-6 bg-primary/10 border-l-4 border-primary rounded-r-lg">
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-primary" />
                          Prerequisites
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Before starting this lesson, ensure you have completed Foundation Techniques, Intensive Training, 
                          and Your First Database. Virtual Palaces build upon the core Memory Palace Method (Exercise 3 & 4 from Foundation Techniques) and require understanding of the five-step palace construction process.
                        </p>
                      </div>
                      <div className="mt-6 p-6 bg-accent/10 border-l-4 border-accent rounded-r-lg">
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Zap className="h-5 w-5 text-accent" />
                          Getting Started
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          You can create your first Virtual Palace immediately using the Matterport tool in the Tools section. Simply browse the public gallery, select a location that resonates with you, and begin your virtual walkthrough. The technology handles the rest.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </section>

            {/* Lesson Sections */}
            {lessons.map((lessonNum) => (
              <section key={lessonNum} id={`lesson-${lessonNum}`} className="scroll-mt-24 mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="border-l-4 border-primary shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader className="bg-primary/5">
                      <CardTitle className="font-headline text-2xl flex items-center gap-2">
                        <Castle className="h-8 w-8 text-primary" />
                        Virtual Palaces
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="prose max-w-none dark:prose-invert">
                        <h3 className="text-xl font-semibold text-primary mb-4">1. What Matterport Brings to the Table</h3>
                        <p className="text-muted-foreground mb-4">
                          So what exactly does Matterport bring to the table?
                        </p>
                        <p className="text-muted-foreground mb-4">
                          It's a tool that creates incredibly immersive, interactive 3D digital environments that you can actually navigate. You can walk from room to room, look all around, move through hallways, and truly see the geometry of a space.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          How it works is by stitching together a ton of depth data and imagery. This makes the environment feel real, spatial, and consistent. The key difference here is that you're not just flipping between static, flat panoramic photos.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          In effect, it gives you a virtual space right on your screen that perfectly mirrors real architectural logic. It has actual rooms, corridors, and doorways.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          This means you, the user, can explore it just like a real building. You can pause, backtrack, get your bearings, and see the relationships between different rooms. You're essentially building a crystal-clear mental map of that entire environment.
                        </p>

                        <h3 className="text-xl font-semibold text-primary mb-4 mt-8">2. Turning That Tech into Virtual Memory Palaces</h3>
                        <p className="text-muted-foreground mb-4">
                          Okay, so how do we take this awesome virtual tour tech and turn it into a powerful 'Virtual Palace' for your memory?
                        </p>
                        <p className="text-muted-foreground mb-4">
                          <strong className="text-foreground">Build highly detailed, customized palaces</strong> You can design your memory palace ahead of time, just like you'd scan or create one of these 3D environments. You get to map out all the rooms, corridors, alcoves, wings, staircases, and anything else you want.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          And because this virtual space is spatially consistent, you can actually "walk through" it in 3D. You'll be able to see where you came from and anticipate where you're going. You can use strong reference points—like a specific painting on the wall, a column, or a window overlooking a garden—to anchor your memory cues.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          <strong className="text-foreground">Map information to distinct locations in 3D.</strong> This is where the magic happens. Each location—a specific room, a corner, a shelf, or a bench—can host a "memory object."
                        </p>
                        <p className="text-muted-foreground mb-4">
                          The richer you make the environment (think more sensory detail, more geometry), the more "cram-space" you have. You can subdivide entire rooms, hallways, and different levels.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Because you can virtually move around and orient yourself, you completely avoid "crowding" your palace mentally. With this, you now have a massive, 3D branching space to play with.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          <strong className="text-foreground">Rehearse, revisit, and re-walk</strong> Just as you would traverse a physical place, you can virtually revisit your memory palace anytime to reinforce those memory paths.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Over time, the palace becomes incredibly familiar. Navigation feels smooth, and recalling your items becomes as easy and natural as strolling through your own home.
                        </p>

                        <h3 className="text-xl font-semibold text-primary mb-4 mt-8">3. Why This Is a Game Changer</h3>
                        <p className="text-muted-foreground mb-4">
                          Now, you might be thinking this sounds like an elegant, flashy gimmick. But I want to be clear: this approach isn't just a neat trick. It has real superiority over simpler mnemonic tools.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Let me break down the difference.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          With a Traditional Memory Palace, you're often just imagining or improvising rooms. But with a Virtual-Tour-Based Palace, you're working with a fully designed, consistent 3D space.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          In the traditional way, your palace can collapse or get confusing as you pack more and more locations (memory spots) in. With the virtual method, it's totally scalable. You can just expand the wings or add new levels.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          It's so easy to lose your orientation or get lost in a purely imagined palace. Here, the spatial consistency means you just... well, you don't get lost.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          With the old method, you have to rely on abstract mapping. With the virtual tour, you have sensory detail, real architecture, and landmarks that truly anchor the memory.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          And finally, traditional recall is often linear (you have to 'walk' the whole path from the start). Here, you can branch, jump, loop, and revisit specific zones anytime you want.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Here's the secret sauce: because the virtual environment mimics real spatial logic, your brain treats it more like "real space" and less like a fuzzy, abstract idea. Human memory is deeply, deeply wired for spatial reasoning—we're built to navigate places, see landmarks, and understand relative directions. By giving your brain these richly structured environments, you're handing it a key to vast, organized mental storage.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Also with more "floor area," you can host thousands of discrete locations with perfect clarity. Instead of trying to squeeze everything into one minimal palace, you can have multiple themed wings or entire floors dedicated to different subjects.
                        </p>

                        <h3 className="text-xl font-semibold text-primary mb-4 mt-8">4. Real World Use</h3>
                        <p className="text-muted-foreground mb-4">
                          "Imagine you walk into a grand mansion. But it's not a generic one—this one was custom-built just for your mind. It has grand halls, quiet chambers, balconies, secret corridors, gardens, and spiral staircases.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Now, imagine that every single thing—each room, each piece of furniture, every little nook—is a 'slot' for an idea, a fact, a formula, or an image.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Instead of trying to abstractly tape information to your brain, you get to 'drive' through your very own memory mansion. You turn left here, you go upstairs, you step into the east wing. You instantly see the painting where you stored 'Newton's Laws,' or the bookshelf nook where you stored your vocabulary, or the glass case holding historical events.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Because everything is anchored spatially, your recall becomes effortless. You just 'walk' in your mind's mansion, and things appear exactly where you left them.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          And the best part? It's not limited. This mansion can expand. You can add rooms, add new floors, or build a secret annex. You never run out of space. You are literally building mental real estate."
                        </p>

                        <h3 className="text-xl font-semibold text-primary mb-4 mt-8">5. A Few Practical Tips & Caveats</h3>
                        <p className="text-muted-foreground mb-4">
                          Before you dive in, let me give you a few practical tips and warnings.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Start with a moderate-sized palace. Don't try to build a 500-room monstrosity on day one. You'll just get overwhelmed. Start with something manageable; you can always grow it over time.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          We strongly encourage using sensory detail. Think about colors, lighting, sounds, even textures or smells. The richer you make the environment, the stronger the memory hook will be.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Use landmarks! A big statue, a fountain in the courtyard, a unique stained-glass window... these make fantastic, unique anchor points. They help you stay oriented and prevent interference between your different memory locations.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Make sure you watch out for "overcrowding." If you jam too many items into one tiny room, interference goes way up and things get jumbled. It's much better to subdivide that room into smaller zones or just expand the palace with a new wing.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          This one is optional, but powerful: You can integrate cues like animations or light changes to actively trigger a memory when you 'navigate' by.
                        </p>

                        <h3 className="text-xl font-semibold text-primary mb-4 mt-8">Benefits</h3>

                        <div className="my-6 rounded-lg border-l-4 border-primary bg-primary/10 p-6">
                          <h4 className="text-lg font-semibold text-primary mb-3">1. Instantly Solves "Sourcing Your Locations" (Step 1):</h4>
                          <ul className="space-y-3 text-muted-foreground ml-6">
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Problem:</strong> The hardest part for many people is brainstorming 26 (or more) locations from their past that they remember well enough.
                              </div>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Solution: Matterport</strong> has a massive public <em>gallery</em> of perfectly-charted, high-definition Memory Palaces, available on demand. You don't need to rely on your (potentially fuzzy) memory of your high school or your old apartment. You can instantly choose to build a palace in the "Washington National Cathedral," the "Palace Of Fine Arts," or even the "Old Joliet Prison," all listed on that site. Your supply of new palaces is virtually infinite.
                              </div>
                            </li>
                          </ul>
                        </div>

                        <div className="my-6 rounded-lg border-l-4 border-primary bg-primary/10 p-6">
                          <h4 className="text-lg font-semibold text-primary mb-3">2. Perfects "Charting a Well-Formed Journey" (Step 3):</h4>
                          <ul className="space-y-3 text-muted-foreground ml-6">
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Problem:</strong> You have to manually design a journey that is linear, doesn't cross itself, and is easy to remember. This takes effort and can have errors.
                              </div>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Solution:</strong> A "Virtual Walkthrough" <em>is</em> a perfectly-formed journey. The path is already pre-determined for you. You simply "walk" the tour from start to finish. The technology guides you in logical, linear order from one station to the next, so it's impossible to "get lost" or "cross your own path." You can learn a massive, complex journey in minutes.
                              </div>
                            </li>
                          </ul>
                        </div>

                        <div className="my-6 rounded-lg border-l-4 border-primary bg-primary/10 p-6">
                          <h4 className="text-lg font-semibold text-primary mb-3">3. Provides Ultimate "Amplification" (Step 5):</h4>
                          <ul className="space-y-3 text-muted-foreground ml-6">
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Problem:</strong> Your palace is only as "Magnetic" as your ability to recall its sensory details (colors, textures, light).
                              </div>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Solution:</strong> This is the amplification. You are looking at a "dimensionally-accurate" 3D model with photorealistic detail. You don't have to (vaguely) remember what the bookshelf in your (micro-station) looks like; you can zoom in and <em>see</em> it. This creates an incredibly vivid and stable mental environment to place your images in.
                              </div>
                            </li>
                          </ul>
                        </div>

                        <div className="my-6 rounded-lg border-l-4 border-primary bg-primary/10 p-6">
                          <h4 className="text-lg font-semibold text-primary mb-3">4. Creates Error-Proof "Recall Rehearsal" (Step 4):</h4>
                          <ul className="space-y-3 text-muted-foreground ml-6">
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Problem:</strong> When you're first learning, you might forget a station or mix up the order, which can weaken the memory.
                              </div>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="text-primary font-bold mt-1">○</span>
                              <div>
                                <strong className="text-foreground">The Solution:</strong> If you ever feel fuzzy on your journey, you don't have to guess. You can just open the virtual tour in the tools section on your phone or computer and "walk" it again. This provides a perfect, error-free review every single time, reinforcing the correct sequence and strengthening the neural pathway far more efficiently.
                              </div>
                            </li>
                          </ul>
                        </div>

                        <div className="my-8 rounded-xl border-4 border-primary bg-primary/10 p-8">
                          <h3 className="text-2xl font-bold text-primary mb-4">Why This Concept is Important</h3>
                          <p className="text-muted-foreground mb-4">
                            It is a powerful force multiplier for your memory for one critical reason that ties back to the core principle: It <strong className="text-foreground">eliminates almost all cognitive load with <em>building</em> the palace.</strong>
                          </p>
                          <p className="text-muted-foreground mb-4">
                            Think back to our core principle: <strong className="text-foreground">"The Less You Have To Remember, The More You Can Remember."</strong>
                          </p>
                          <p className="text-muted-foreground mb-4">
                            The "old" way requires you to use mental energy to:
                          </p>
                          <ol className="list-decimal list-inside space-y-2 text-muted-foreground ml-4 mb-4">
                            <li>Choose the location.</li>
                            <li>Remember the journey you designed.</li>
                            <li>Remember the stations you picked.</li>
                            <li>Remember the <em>information</em> you encoded.</li>
                          </ol>
                          <p className="text-muted-foreground mb-4">
                            With the Virtual Palaces method it "outsources" the first three tasks to the technology. The Matterport tours remembers the entire palace <em>for you.</em>
                          </p>
                          <p className="text-muted-foreground mb-6">
                            This <strong className="text-foreground">frees up all of your working memory and mental energy</strong> to focus <em>only</em> on the one thing that actually matters: <strong className="text-foreground">creating creative, vivid, and action-filled associative-imagery (Step 3) for the information you want to learn.</strong>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </section>
            ))}

            <div className="flex justify-center mt-16">
              <LessonCompleteButton lessonSlug="virtual-palaces" label="Virtual Palaces" />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
