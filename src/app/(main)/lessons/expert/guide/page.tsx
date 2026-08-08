
'use client';

import { Header } from '@/components/layout/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Brain, LinkIcon, Archive, Repeat } from 'lucide-react';
import { LessonCompleteButton } from '@/components/lessons/lesson-complete-button';

const lessons = Array.from({ length: 11 }, (_, i) => 13 + i);

export default function LessonGuideExpertPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Your First Database" />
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
                      href={`#lesson-${lessons[0]}`}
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
                  className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl"
                  animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl"
                  animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
                  transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="relative z-10">
                  <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 font-headline text-3xl font-bold text-primary flex items-center gap-2"
                  >
                    <Sparkles className="h-8 w-8" />
                    What you will learn
                  </motion.h2>

                  <div className="space-y-8">
                    <Card className="border-l-4 border-primary bg-card shadow-2xl">
                      <CardHeader>
                        <CardTitle className="font-headline text-2xl">
                          How It Works: The Core Principles
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-6">Memory isn't a gift, it's a skill. The NeuroFlow system is built on a four-step process that works with your brain's natural ability to remember visual information and stories.</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                          <div className="text-center p-4 rounded-lg bg-secondary">
                            <Brain className="h-10 w-10 mx-auto text-accent mb-2" />
                            <h4 className="font-semibold text-foreground mb-2">1. Information → Images</h4>
                            <p className="text-sm text-muted-foreground">Convert abstract data like names, numbers, and concepts into concrete visual images.</p>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-secondary">
                            <LinkIcon className="h-10 w-10 mx-auto text-accent mb-2" />
                            <h4 className="font-semibold text-foreground mb-2">2. Images → Connections</h4>
                            <p className="text-sm text-muted-foreground">Create a memorable story or link to connect your images in a logical sequence.</p>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-secondary">
                            <Archive className="h-10 w-10 mx-auto text-accent mb-2" />
                            <h4 className="font-semibold text-foreground mb-2">3. Connections → Storage</h4>
                            <p className="text-sm text-muted-foreground">Place your image stories into a pre-memorized mental location, your "Memory Palace."</p>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-secondary">
                            <Repeat className="h-10 w-10 mx-auto text-accent mb-2" />
                            <h4 className="font-semibold text-foreground mb-2">4. Review → Permanence</h4>
                            <p className="text-sm text-muted-foreground">Use specific repetition techniques to move information into long-term memory.</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-primary bg-card shadow-2xl">
                      <CardHeader>
                        <CardTitle className="font-headline text-2xl">
                          Building Your Memory Palace
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">This 4-level system creates over 100 organized "storage slots" in your mind, each with a unique mental address.</p>
                        <div className="bg-primary/10 p-6 rounded-lg text-center">
                          <p className="font-bold text-xl text-primary mb-2">Result: 100+ Storage Locations</p>
                          <p className="text-muted-foreground">Each with a unique address, like <span className="font-mono bg-primary/20 px-2 py-1 rounded">2.3.4</span> (Peephole → TV Set → Stand).</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </section>

            <div className="prose prose-invert max-w-none">
              <section id="lesson-13" className="scroll-mt-24">
                <h2>Lesson 13</h2>
                <h3>Building Your First Mental Database</h3>
                <p>
                  Hey there! Welcome to a foundational lesson in The NeuroFlow
                  System. You&apos;re about to build the mental architecture that
                  will hold all the incredible information you&apos;re going to
                  memorize.
                </p>
                <h4>A Few Quick Words Before We Start</h4>
                <p>
                  It&apos;s super important that you make these techniques your own.
                  The whole coding process is built on the information that&apos;s
                  already in your memory. You&apos;ll only be able to decode visual
                  images and associations if they truly make sense to you.
                </p>
                <p>
                  Think of our material as a guide or a template. If you come up
                  with a better, more personal way to code something, definitely
                  use your version! Your memorization will be so much stronger.
                  Just make sure you&apos;re sticking to the core rules of the
                  NeuroFlow System.
                </p>
                <p>For example:</p>
                <p>
                  Let&apos;s say we want to memorize the Japanese word &quot;Niwa.&quot; We
                  could use the Encoding by Consonance Technique and link it to
                  the word &quot;
                  <strong>Biwa</strong>&quot; (an ancient Japanese lute).
                </p>
                <p>
                  But what if you&apos;ve never heard of a &quot;Biwa&quot;? That image is
                  useless to you! In that case, you&apos;d create your own
                  association, maybe by breaking the word down:
                  <strong>NI</strong> (like a NIghtingale) + <strong>WA</strong> (like
                  a WAffle). Picture a nightingale sitting on a waffle—boom,
                  &quot;Niwa&quot;!
                </p>
                <p>
                  Your journey to memorizing massive amounts of new words is just
                  beginning. Let&apos;s get to it!
                </p>
                <h4>Formatting Your Memory: Your First Database</h4>
                <p>
                  Welcome to your next training course: &quot;Your First Data Base.&quot;
                  🧠
                </p>
                <p>
                  Here’s what we&apos;re going to accomplish together:
                </p>
                <ul>
                  <li>
                    Learn to memorize 25 common types of information, from phone
                    numbers and dates to names, formulas, and even jokes, using a
                    whole toolkit of memorization techniques.
                  </li>
                  <li>
                    Systematize your learning by creating a powerful four-level
                    support image system.
                  </li>
                  <li>
                    Master three powerful repetition techniques to lock information
                    into your long-term memory for good.
                  </li>
                  <li>
                    Become fluent in reading information that you&apos;ve encoded
                    into visual images, right inside your imagination.
                  </li>
                </ul>
                <p>
                  Throughout this course, you&apos;ll be memorizing
                  <strong>100 units of information</strong>. An information unit
                  could be a single phone number or an entire paragraph of text.
                </p>
                <p>
                  You&apos;ll notice the data is numbered like 1.4.3 or 4.3.1. This
                  is designed to help you navigate your support image system
                  effortlessly, so you can pull up information by its number
                  without needing any prompting questions.
                </p>
                <p>
                  By the end of this, you will remember
                  <strong>all the information in the attached file</strong>,
                  forwards and backward. You&apos;ll be able to answer any question
                  about it and recall it by its number alone.
                </p>
                <p>
                  Heads up! Every exercise in this course is meant for long-term
                  memorization, whether you plan on using the data daily or not.
                  This is about building the skill.
                </p>
                <h4>Forming a Four-Level Support Image System</h4>
                <p>
                  The magic of this system is that you can use
                  <strong>ANY random images to build it</strong>. This is great
                  because you&apos;ll never run out of images, which can sometimes
                  happen with methods like the Memory Palace method where you&apos;re
                  limited to familiar places.
                </p>
                <p>
                  Your support image system is something you build ahead of time.
                  It&apos;s always a good idea to have a block of 125 support images
                  ready to go in your memory. Right now, we&apos;re going to build
                  a block that contains <strong>100 support images</strong>.
                </p>
                <h5>Level 1: The Anchor Image</h5>
                <p>
                  For our first level, we&apos;ll use the Memory Palace method to pick a
                  single, strong anchor image. Let&apos;s use the
                  <strong>entrance door to your home</strong>. Picture it clearly
                  in your mind. This is our main gate.
                </p>
                <h5>Level 2: The Main Hubs</h5>
                <p>
                  Next, we&apos;ll use the &quot;image part selection&quot; technique. We&apos;re
                  going to break down our &quot;Door&quot; image into four smaller
                  parts. Always select these parts in the same direction:
                  <strong>top to bottom, and left to right</strong>.
                </p>
                <p>On our door, let&apos;s select these four images:</p>
                <ul>
                  <li>The number plate</li>
                  <li>The peephole</li>
                  <li>The door handle</li>
                  <li>The lock</li>
                </ul>
                <p>
                  Take a moment to imagine each of these parts separately and
                  magnified. See the whole door, and then zoom in on these four
                  distinct images on it.
                </p>
                <h5>Level 3: The Image Chains</h5>
                <p>
                  The third level is made up of short sequences of random images
                  (usually about five images each). We&apos;ll connect these images
                  using the &quot;Chain&quot; technique. The first image of each chain
                  will be linked to one of our Level 2 support images (the door
                  parts).
                </p>
                <p>Here are our chains:</p>
                <ul>
                  <li>
                    Connected to the Number Plate: Radio -&gt; Electric Guitar -&gt;
                    Alarm Clock -&gt; Teakettle with a Whistle -&gt; Hand Pump
                  </li>
                  <li>
                    Connected to the Peephole: Fire Extinguisher -&gt; Headphones
                    -&gt; TV Set -&gt; Table Lamp -&gt; Flower in a Pot
                  </li>
                  <li>
                    Connected to the Handle: Clothes Washer -&gt; Cell Phone -&gt;
                    Screw and Nut -&gt; Air Conditioner -&gt; Coffee Maker
                  </li>
                  <li>
                    Connected to the Lock: Slingshot -&gt; Open Stapler -&gt; Paper
                    Punch -&gt; Pencil -&gt; Piano -&gt; Air Balloon
                  </li>
                </ul>
                <h5>Level 4: The Terminal Images (Where the Data Lives!)</h5>
                <p>
                  This is the final level! The images here are the
                  &quot;terminal&quot; or end-point images where you&apos;ll connect the
                  actual data you want to memorize. We get these images by once
                  again using the &quot;image part selection&quot; technique, breaking
                  down each of our Level 3 images into
                  <strong>five smaller parts</strong>.
                </p>
                <p>
                  The first three levels are just the scaffolding—this fourth
                  level is the destination.
                </p>
                <p>
                  Visualize these Level 4 images in your mind, selecting the
                  sub-images from left to right and top to bottom.
                </p>
                <ul>
                  <li>
                    Radio: Strap, antenna, loudspeaker, tuning scale, tuning
                    handle
                  </li>
                  <li>
                    Electric Guitar: Tone regulators, fingerboard, pickup,
                    bridge, output jack
                  </li>
                  <li>
                    Alarm Clock: Button, bells, dial, clock hand, stand
                  </li>
                  <li>
                    Teakettle: Handle, lid, whistle, spout, body
                  </li>
                  <li>
                    Hand Pump: Spout, handle (top part), top part of pump, stand,
                    handle
                  </li>
                  <li>
                    Fire Extinguisher: Bottom pipe, top pipe, top part,
                    push-handle, metal ring
                  </li>
                  <li>
                    Headphones: Upper arc, speaker, wire, plastic part of jack,
                    jack
                  </li>
                  <li>
                    TV Set: Double antenna, screen, buttons, stand, power jack
                  </li>
                  <li>
                    Table Lamp: Lampshade, light bulb, electric unit, stand,
                    foundation
                  </li>
                  <li>
                    Flower in a Pot: Big leaf, stem, soil, the pot, root
                  </li>
                  <li>
                    Clothes Washer: Screen, buttons, coin hole, lid, inside
                    container
                  </li>
                  <li>
                    Cell Phone: Antenna, speaker, screen, keypad, cable slot
                  </li>
                  <li>
                    Bolt and Nut: Slot for screwdriver, bolt-head, thread, nut,
                    bolt-end
                  </li>
                  <li>
                    Air Conditioner: AC top, buttons, plastic protectors, fan,
                    power button
                  </li>
                  <li>
                    Coffee Maker: Water box, filter container lid, filter, glass
                    container, handle
                  </li>
                  <li>
                    Slingshot: Handle, branches, rubber band fixation, rubber
                    band, leather piece
                  </li>
                  <li>
                    Open Stapler: Top plastic part, connection area, staples,
                    staple pusher, stand
                  </li>
                  <li>
                    Paper Punch: Top metal part, connection area, spring, size
                    line, stand
                  </li>
                  <li>
                    Pencil: Eraser, metallic ring, body, sharp part, slate pencil
                  </li>
                  <li>
                    Piano: Music stand, keyboard lid, keyboard, pedal stand,
                    pedal
                  </li>

                  <li>
                    Air Balloon: Top, middle part, air heater, basket, sandbag
                  </li>
                </ul>
                <h4>Your Support Image System: A Visual Map</h4>
                <p>
                  Here&apos;s a diagram that shows how this four-level system works.
                  It’s a powerful structure that gives you a huge capacity for
                  storage!
                </p>
                <p>
                  A standard block like this one usually holds
                  <strong>125 terminal support images</strong> (the ones in
                  violet in the diagram). We divide by five because it&apos;s easy to
                  remember: five images in a sequence, and five parts for each
                  of those images.
                </p>
                <p>
                  Think about it: just by using 10 images in your hallway with
                  the Memory Palace method, you could create a support image block for
                  each one, giving you{' '}
                  <strong>1,250 information cells</strong> in your hall alone!
                </p>
                <p>
                  Crucial Step: You need to have this support image block
                  memorized before you start attaching information to it.
                </p>
                <p>
                  Let&apos;s build it now. It only takes making 25 connections to
                  create this 100-image block.
                </p>
                <p>
                  Imagine your door. Zoom in on the
                  <strong>number plate</strong>. Now, create a chain:
                  <strong>
                    number plate -&gt; radio -&gt; electric guitar -&gt; alarm clock
                    -&gt; teakettle -&gt; hand pump
                  </strong>
                  .
                </p>
                <p>
                  Now, zoom in on the peephole. Create the next chain:
                  <strong>
                    peephole -&gt; fire-extinguisher -&gt; headphones -&gt; TV-set
                    -&gt; table lamp -&gt; a flower in a pot
                  </strong>
                  .
                </p>
                <p>
                  Next, zoom in on the door handle. Chain these together:
                  <strong>
                    door handle -&gt; clothes washer -&gt; cell phone -&gt; bolt and
                    nut -&gt; air conditioner -&gt; coffee maker
                  </strong>
                  .
                </p>
                <p>
                  Finally, zoom in on the lock. Create the last chain:
                  <strong>
                    lock -&gt; slingshot -&gt; stapler -&gt; paper punch -&gt; pencil
                    -&gt; piano -&gt; air balloon
                  </strong>
                  .
                </p>
                <p>
                  Take a moment to walk through these images in your mind. You
                  enter through the &quot;Door.&quot; If you focus on the &quot;Door
                  handle,&quot; your mind will immediately jump to the &quot;Clothes
                  washer, cell phone...&quot; sequence.
                </p>
                <p>
                  Remember, these images are just the auxiliary structure. The
                  real data gets connected to the Level 4 images—the parts of
                  each of these objects.
                </p>
                <p>
                  Now, let&apos;s look at how this system is numbered so you can find
                  anything instantly.
                </p>
                <h4>The Numbering System: Your Mental GPS</h4>
                <p>
                  The numbering principle is actually very simple. Don&apos;t try to
                  memorize the numbers themselves; just understand the logic. An
                  image is found using three numbers.
                </p>
                <p>
                  First Number: This is the sequence number (the Level 2 image).
                </p>
                <ul>
                  <li>1: Number Plate sequence</li>
                  <li>2: Peephole sequence</li>
                  <li>3: Door Handle sequence</li>
                  <li>4: Lock sequence</li>
                </ul>
                <p>
                  Second Number: This is the image number within that sequence
                  (the Level 3 image).
                </p>
                <p>
                  For sequence #1: Radio is <strong>1</strong>, Guitar is 2,
                  Teakettle is 3, etc.
                </p>
                <p>
                  Third Number: This is the sub-image or part number on that
                  Level 3 image (the Level 4 terminal image).
                </p>
                <p>
                  For the Radio (1.1): Strap is <strong>1</strong>, Antenna is 2,
                  Loudspeaker is 3, etc.
                </p>
                <p>
                  So, the image at 1.2.3 would be: Sequence 1 (Number Plate)
                  -&gt; Image 2 (Electric Guitar) -&gt; Part 3 (Pickup). See? It&apos;s
                  that simple!
                </p>
                <p>
                  Here is the full list of your 100 terminal support images with
                  their corresponding numbers.
                </p>
                <h5>1.1 - Radio</h5>
                <ul>
                  <li>1.1.1. Radio strap</li>
                  <li>1.1.2. Antenna</li>
                  <li>1.1.3. Loudspeaker</li>
                  <li>1.1.4. Tuning scale</li>
                  <li>1.1.5. Tuning handle</li>
                </ul>
                <h5>1.2 - Electric guitar</h5>
                <ul>
                  <li>1.2.1. Tone regulators</li>
                  <li>1.2.2. Fingerboard</li>
                  <li>1.2.3. Pickup</li>
                  <li>1.2.4. Bridge</li>
                  <li>1.2.5. Output jack</li>
                </ul>
                <h5>1.3 - Alarm clock</h5>
                <ul>
                  <li>1.3.1. Alarm clock button</li>
                  <li>1.3.2. Bells</li>
                  <li>1.3.3. Dial</li>
                  <li>1.3.4. Clock Hand</li>
                  <li>1.3.5. Stand</li>
                </ul>
                <h5>1.4 - Kettle</h5>
                <ul>
                  <li>1.4.1. Handle</li>
                  <li>1.4.2. Lid</li>
                  <li>1.4.3. Whistle</li>
                  <li>1.4.4. Spout</li>
                  <li>1.4.5. Body</li>
                </ul>
                <h5>1.5 - Hand Pump</h5>
                <ul>
                  <li>1.5.1. Spout</li>
                  <li>1.5.2. Top Handle</li>
                  <li>1.5.3. Pumps&apos; top</li>
                  <li>1.5.4. Stand</li>
                  <li>1.5.5. Handle</li>
                </ul>
                <h5>2.1 - Fire-extinguisher</h5>
                <ul>
                  <li>2.1.1. Bottom pipe</li>
                  <li>2.1.2. Top pipe</li>
                  <li>2.1.3. Top extinguishers&apos; part</li>
                  <li>2.1.4. Push handle</li>
                  <li>2.1.5. Metal ring</li>
                </ul>
                <h5>2.2 - Headphones</h5>
                <ul>
                  <li>2.2.1. Upper arc</li>
                  <li>2.2.2. Speaker</li>
                  <li>2.2.3. Wire</li>
                  <li>2.2.4. Plastic part of jack</li>
                  <li>2.2.5. Jack</li>
                </ul>
                <h5>2.3 - TV-Set</h5>
                <ul>
                  <li>2.3.1. Double antenna on the top</li>
                  <li>2.3.2. Screen</li>
                  <li>2.3.3. Buttons</li>
                  <li>2.3.4. Stand</li>
                  <li>2.3.5. Power jack</li>
                </ul>
                <h5>2.4 - Table lamp</h5>
                <ul>
                  <li>2.4.1. Lampshade</li>
                  <li>2.4.2. Light Bulb</li>
                  <li>2.4.3. Electric unit</li>
                  <li>2.4.4. Stand</li>
                  <li>2.4.5. Foundation</li>
                </ul>
                <h5>2.5 - A flower in a pot</h5>
                <ul>
                  <li>2.5.1. Big leaf</li>
                  <li>2.5.2. Stem</li>
                  <li>2.5.3. Ground in the pot</li>
                  <li>2.5.4. Pot</li>
                  <li>2.5.5. Root</li>
                </ul>
                <h5>3.1 - Clothes washer</h5>
                <ul>
                  <li>3.1.1. Screen</li>
                  <li>3.1.2. Buttons</li>
                  <li>3.1.3. Coin hole</li>
                  <li>3.1.4. Lid</li>
                  <li>3.1.5. Inside container</li>
                </ul>
                <h5>3.2 - Cell phone</h5>
                <ul>
                  <li>3.2.1. Antenna</li>
                  <li>3.2.2. Speaker</li>
                  <li>3.2.3. Screen</li>
                  <li>3.2.4. Keypad</li>
                  <li>3.2.5. Cable slot</li>
                </ul>
                <h5>3.3 - Bolt and nut</h5>
                <ul>
                  <li>3.3.1. Slot for screwdriver</li>
                  <li>3.3.2. Bolt-head</li>
                  <li>3.3.3. Thread</li>
                  <li>3.3.4. Nut</li>
                  <li>3.3.5. Bolt-end</li>
                </ul>
                <h5>3.4 - Air conditioner</h5>
                <ul>
                  <li>3.4.1. AC Top</li>
                  <li>3.4.2. AC Buttons</li>
                  <li>3.4.3. AC Plastic protectors</li>
                  <li>3.4.4. AC Fan</li>
                  <li>3.4.5. AC Power switch</li>
                </ul>
                <h5>3.5 - Coffee maker</h5>
                <ul>
                  <li>3.5.1. Water box</li>
                  <li>3.5.2. Filter container lid</li>
                  <li>3.5.3. Filter</li>
                  <li>3.5.4. Glass coffee container</li>
                  <li>3.5.5. Container handle</li>
                </ul>
                <h5>4.1 - Slingshot</h5>
                <ul>
                  <li>4.1.1. Handle</li>
                  <li>4.1.2. Branches</li>
                  <li>4.1.3. Fixation of rubber band</li>
                  <li>4.1.4. Rubber band</li>
                  <li>4.1.5. Leather piece</li>
                </ul>
                <h5>4.2 - Stapler</h5>
                <ul>
                  <li>4.2.1. Top plastic part</li>
                  <li>4.2.2. Parts connection area</li>
                  <li>4.2.3. Staples</li>
                  <li>4.2.4. Staples&apos; pusher</li>
                  <li>4.2.5. Stand</li>
                </ul>
                <h5>4.3 - Paper punch</h5>
                <ul>
                  <li>4.3.1. Top metal part</li>
                  <li>4.3.2. Parts connection area</li>
                  <li>4.3.3. Spring</li>
                  <li>4.3.4. Size line</li>
                  <li>4.3.5. Stand</li>
                </ul>
                <h5>4.4 - Pencil with eraser</h5>
                <ul>
                  <li>4.4.1. Eraser</li>
                  <li>4.4.2. Metallic ring</li>
                  <li>4.4.3. Body</li>
                  <li>4.4.4. Sharp part</li>
                  <li>4.4.5. Slate pencil</li>
                </ul>
                <h5>4.5 - Piano</h5>
                <ul>
                  <li>4.5.1. Music print stand</li>
                  <li>4.5.2. Keyboard lid</li>
                  <li>4.5.3. Keyboard</li>
                  <li>4.5.4. Pedal stand</li>
                  <li>4.5.5. Pedal</li>
                </ul>
                <h5>4.6 - Air balloon</h5>
                <ul>
                  <li>4.6.1. Top</li>
                  <li>4.6.2. Air balloons&apos; middle part</li>
                  <li>4.6.3. Air heater</li>
                  <li>4.6.4. Basket</li>
                  <li>4.6.5. Sand bag</li>
                </ul>
                <h4>Your Mission: Lock It In! 🚀</h4>
                <p>
                  Your goal now is to fix this support image block firmly in your
                  memory through mental repetition. Practice viewing the images
                  in your imagination without saying their names inside your
                  head. You want to get to a point where you can instantly
                  determine the number of any terminal support image.
                </p>
                <p>
                  You&apos;ll soon realize how compact and efficient it is to store
                  information as visual images. What takes a long time to
                  describe in words can be viewed in your imagination in a flash.
                  It&apos;s a lot like browsing folders and files on a computer.
                  You&apos;ll learn to &quot;page through&quot; these support images
                  like slides: strap, antenna, loudspeaker, tuning scale, and
                  so on.
                </p>
                <p>
                  Practice viewing your terminal support images at a speed of
                  <strong>one image per second</strong>. To block out that inner
                  voice, try reciting a poem you know by heart or counting in
                  your head while you visualize.
                </p>
                <p>
                  Do not change the images or their numbering! All the exercises
                  in the &quot;Your First Data Base&quot; course will be attached to this
                  support image block you&apos;ve just memorized.
                </p>
                <p>
                  Keep up the great work and continue your practice with number
                  drills. Set a goal of memorizing 30 numbers.
                </p>
              </section>
              <hr />
              <section id="lesson-14" className="scroll-mt-24">
                <h2>Lesson 14</h2>
                <h3>Memorizing Schedules and Dates</h3>
                <p>
                  Alright, let&apos;s start putting your new mental database to work!
                  We&apos;re now going to dive into the techniques for memorizing
                  some of the most common types of information you&apos;ll encounter.
                </p>
                <p>
                  For each type of information, we&apos;ll walk through a few
                  examples together. Your job will be to fix each example onto
                  the support image system you just built in Lesson 13. As we
                  go, your support images will start to fill up with different
                  kinds of data, creating a rich and varied database in your
                  mind.
                </p>
                <p>
                  This isn&apos;t just a one-time thing; we&apos;re storing this data
                  in your long-term memory. Through these examples, you&apos;ll
                  master different methods for making information stick. Once
                  you&apos;ve got it down, you can memorize any new data you need
                  just by following the same process.
                </p>
                <h4>Lesson Timetables 🗓️</h4>
                <h5>
                  1.1.1. Monday - mathematics, history, drawing, physical
                  exercises, and literature
                </h5>
                <p>
                  Our support image for this is
                  <strong>&quot;radio strap&quot; (1.1.1)</strong>.
                </p>
                <p>
                  The information we need to store has six elements: Monday, and
                  the five subjects. Notice that all of these are &quot;figurative
                  codes&quot;—they are concepts, not concrete objects. According
                  to the NeuroFlow system rules, alpha codes can only be
                  <strong>elements of an association, not the main base</strong>.
                </p>
                <p>
                  So, we need to create an association base. We can use any
                  random image for this. Let&apos;s pick a
                  <strong>&quot;bus.&quot;</strong>
                </p>
                <p>
                  First, we need to link our base (the bus) to Monday. We&apos;ll
                  use the alpha code for Monday, which is a
                  <strong>&quot;MoNitor.&quot;</strong> So, imagine a huge computer
                  monitor sitting on the roof of the bus. This picture tells your
                  brain, &quot;The information stored on this bus is for Monday.&quot;
                </p>
                <p>
                  Next, we need images for the five subjects. You can pick these
                  randomly using symbolization. Just be consistent—always use
                  the same image for the same subject.
                </p>
                <ul>
                  <li>Mathematics - graph</li>
                  <li>History - Napoleon hat</li>
                  <li>Drawing - paint</li>
                  <li>Physical exercises - weight</li>
                  <li>Literature - book</li>
                </ul>
                <p>
                  Now, we need to place these five images onto our &quot;bus&quot;
                  association. To do that, we&apos;ll select five parts of the bus
                  to act as mini-hooks: the
                  <strong>
                    headlights, windshield wipers, steering wheel, driver&apos;s
                    seat, and a pedal
                  </strong>
                  .
                </p>
                <p>Let&apos;s make the connections:</p>
                <ul>
                  <li>Headlights -&gt; graph (mathematics)</li>
                  <li>Windshield wipers -&gt; Napoleon hat (history)</li>
                  <li>Steering wheel -&gt; paint (drawing)</li>
                  <li>Driver&apos;s seat -&gt; weight (P.E.)</li>
                  <li>Pedal -&gt; book (literature)</li>
                </ul>
                <p>
                  The final step is to fix our main association base (the bus) to
                  our support image (the radio strap). Imagine the
                  <strong>bus is stuck in the radio strap</strong>.
                </p>
                <p>
                  Remember, no matter how complex the technique seems, it always
                  boils down to one simple mental operation:
                  <strong>connecting two images at a time</strong>.
                </p>
                <p>Let&apos;s review the whole process:</p>
                <ol>
                  <li>
                    Introduce an association base: A &quot;Bus.&quot;
                  </li>
                  <li>
                    Code the day: Connect the bus to a &quot;monitor&quot; for Monday.
                  </li>
                  <li>
                    Select parts of the base: Headlights, wipers, steering
                    wheel, seat, pedal.
                  </li>
                  <li>
                    Choose alpha codes for subjects: Graph, Napoleon hat,
                    paint, weight, book.
                  </li>
                  <li>Connect Part 1: Headlights -&gt; graph.</li>
                  <li>Connect Part 2: Wipers -&gt; Napoleon hat.</li>
                  <li>Connect Part 3: Steering wheel -&gt; paint.</li>
                  <li>Connect Part 4: Driver&apos;s seat -&gt; weight.</li>
                  <li>Connect Part 5: Pedal -&gt; book.</li>
                  <li>Fix to support image: Radio strap -&gt; bus.</li>
                </ol>
                <p>
                  When you recall this, you&apos;ll see the images, but you&apos;ll name
                  them with their meaning: not &quot;graph,&quot; but &quot;mathematics.&quot;
                </p>
                <h5>
                  1.1.2. Tuesday - English, geometry, history, mathematics, and
                  music
                </h5>
                <p>
                  Our support image is <strong>&quot;Antenna&quot; (1.1.2)</strong>.
                </p>
                <p>
                  Let&apos;s use
                  <strong>&quot;roller skates&quot;</strong> as our random association
                  base. The alpha code for Tuesday is
                  <strong>&quot;ToaSt.&quot;</strong> Imagine a piece of toast balanced
                  on top of the roller skates.
                </p>
                <p>
                  Parts of the roller skates: strap, laces, frame, wheel, and
                  brake.
                </p>
                <p>Figurative codes for subjects:</p>
                <ul>
                  <li>English - Tower Bridge</li>
                  <li>Geometry - Pair of compasses</li>
                  <li>History - Napoleon hat</li>
                  <li>Mathematics - graph</li>
                  <li>Music - flute</li>
                </ul>
                <p>Now, make the connections:</p>
                <ul>
                  <li>Strap -&gt; Tower Bridge</li>
                  <li>Laces -&gt; Pair of compasses</li>
                  <li>Frame -&gt; Napoleon hat</li>
                  <li>Wheel -&gt; graph</li>
                  <li>Brake -&gt; flute</li>
                </ul>
                <p>
                  Finally, fix the association to the support image:
                  <strong>antenna -&gt; roller skates</strong>.
                </p>
                <h4>Historical Dates 📜</h4>
                <h5>
                  1.1.3. Year 1398 - Timur invaded India and occupied Delhi
                </h5>
                <p>
                  Support image: <strong>&quot;Loudspeaker&quot; (1.1.3)</strong>
                </p>
                <p>
                  This information has four key elements: 398, Timur, India, and
                  Delhi. (We can omit the &quot;1&quot; in the year and just add it
                  back when we recall). Let&apos;s use Timur as our association
                  base.
                </p>
                <p>
                  For a name like &quot;Timur,&quot; we can create a combined association
                  base. This means we&apos;ll use two or three images to represent
                  one concept. Let&apos;s break the name down:
                  <strong>TI + MUR</strong>. We can turn this into TIn and leMUR.
                  Imagine a lemur with a tin can in its mouth—this vivid image
                  represents &quot;Timur.&quot;
                </p>
                <p>
                  Now we can record the other elements onto the parts of our
                  lemur: its <strong>foot, back, and tail</strong>.
                </p>
                <ul>
                  <li>
                    398 - Blue CeLery (using the standard NeuroFlow code)
                  </li>
                  <li>India - incense (symbolization)</li>
                  <li>Delhi - ELIxir (encoding by consonance)</li>
                </ul>
                <p>Make the connections:</p>
                <ul>
                  <li>Foot -&gt; blue celery</li>
                  <li>Back -&gt; incense</li>
                  <li>Tail -&gt; bottle with lightning elixir</li>
                </ul>
                <p>
                  Fix it to the support image:
                  <strong>loudspeaker -&gt; lemur</strong>.
                </p>
                <h5>1.1.4. Year 1703 - foundation of St. Petersburg</h5>
                <p>
                  Support image: <strong>&quot;Tuning scale&quot; (1.1.4)</strong>
                </p>
                <p>
                  This is simpler, with only two elements:
                  <strong>703</strong> and Petersburg.
                </p>
                <ul>
                  <li>703 - DuMBbell (standard NFS code)</li>
                  <li>Petersburg - swing bridges (symbolization)</li>
                </ul>
                <p>
                  Create a simple connection: a
                  <strong>dumbbell lying on a swing bridge</strong>. Now, fix this
                  association to the support image:
                  <strong>Tuning scale -&gt; a swing bridge</strong>.
                </p>
                <h5>1.1.5. Year 1787 - adoption of US constitution</h5>
                <p>
                  Support image: <strong>&quot;Tuning handle&quot; (1.1.5)</strong>
                </p>
                <p>
                  Three elements: 787, constitution, USA. Let&apos;s use the
                  constitution as the base.
                </p>
                <ul>
                  <li>787 - SaLaD (standard NFS code)</li>
                  <li>Constitution - Themis scales (symbolization)</li>
                  <li>USA - American flag</li>
                </ul>
                <p>
                  Select two parts of the scales: the
                  <strong>stand and the plates</strong>.
                </p>
                <ul>
                  <li>Scales stand -&gt; American flag</li>
                  <li>Scales plates -&gt; salad</li>
                </ul>
                <p>
                  Fix it to the support image:
                  <strong>tuning handle -&gt; scales</strong>.
                </p>
                <h5>
                  1.2.1. Year 1806 - Rein Union - Union of 36 Germanic states
                  under the protectorate of Napoleon I
                </h5>
                <p>
                  Support image: <strong>&quot;Tone regulators&quot; (1.2.1)</strong>
                </p>
                <p>
                  This one&apos;s a bit more complex, with 5 elements:
                  <strong>806, Rein union, 36, protectorate, Napoleon</strong>.
                  Let&apos;s use &quot;Rein union&quot; as the base. Let&apos;s represent this
                  with an image of
                  <strong>
                    two REINdeer connected by leashes (&quot;union&quot;)
                  </strong>
                  .
                </p>
                <p>Parts of the reindeer: leash, horn, hoof, and tail.</p>
                <p>Images for the elements:</p>
                <ul>
                  <li>806 - Long MiXer</li>
                  <li>36 - BoX</li>
                  <li>protectorate - protector (like an elbow protector)</li>
                  <li>Napoleon I - Napoleon statue</li>
                </ul>
                <p>Make the connections:</p>
                <ul>
                  <li>Leash -&gt; Long mixer</li>
                  <li>Horn -&gt; Box</li>
                  <li>Hoof -&gt; Elbow Protector</li>
                  <li>Tail -&gt; Napoleon statue</li>
                </ul>
                <p>
                  Fix it to the support image:
                  <strong>
                    tone regulators -&gt; two reindeer connected with leashes
                  </strong>
                  .
                </p>
                <h4>Dates of an Event&apos;s Beginning/End</h4>
                <h5>1.2.2. 1377-1399 - Reign of Richard II in England</h5>
                <p>
                  Support image: <strong>&quot;Fingerboard&quot; (1.2.2)</strong>
                </p>
                <p>
                  Four elements: 377, 399, England, Richard II. Let&apos;s use
                  Richard II as the base.
                </p>
                <p>
                  Let&apos;s create a combined base. Break &quot;Richard II&quot; into RICH
                  + II. This can become a
                  <strong>
                    RICH man&apos;s money bag with two knots on top (for II)
                  </strong>
                  . This is like creating a little rebus puzzle for your brain!
                </p>
                <ul>
                  <li>377 - BeD-Spread</li>
                  <li>399 - Black CaCtus</li>
                  <li>England - Tower Bridge</li>
                </ul>
                <p>Connect these to parts of the money bag:</p>
                <ul>
                  <li>Knot on the bag -&gt; Bed-spread</li>
                  <li>Top part of the bag -&gt; Black cactus</li>
                  <li>Hole in the bottom -&gt; Tower Bridge</li>
                </ul>
                <p>
                  Fix it to the support image:
                  <strong>
                    fingerboard -&gt; big bag of money with two knots
                  </strong>
                  .
                </p>
                <h5>
                  1.2.3. 1650-1702 - Reign of English king William III of Orange
                </h5>
                <p>
                  Support image: <strong>&quot;Pick-up&quot; (1.2.3)</strong>
                </p>
                <p>
                  Five elements: 650, 702, England, William III, Orange. Let&apos;s
                  use William III as the base.
                </p>
                <p>
                  Let&apos;s transform &quot;William III&quot; into WILLow + dIAMonds + 3.
                  Imagine a willow tree with three diamonds glued to it.
                </p>
                <ul>
                  <li>650 - PaRMesan</li>
                  <li>702 - SeMiTrailer</li>
                  <li>England - Tower Bridge</li>
                  <li>Orange - an orange</li>
                </ul>
                <p>
                  Connect these to four parts of your willow tree image. Then,
                  fix the association:{' '}
                  <strong>pick-up -&gt; willow with 3 glued diamonds</strong>.
                </p>
                <h5>1.2.4. 1762-1796 - Reign of Catherine II</h5>
                <p>
                  Support image: <strong>&quot;Bridge&quot; (1.2.4)</strong>
                </p>
                <p>
                  Three elements:
                  <strong>762, 796, Catherine II</strong>. Let&apos;s make Catherine
                  II the base. It sounds a bit like &quot;catering.&quot; So, let&apos;s
                  picture
                  <strong>two catering stands to encode &quot;Catherine II.&quot;</strong>
                </p>
                <ul>
                  <li>762 - SPHinx</li>
                  <li>796 - SCePter</li>
                </ul>
                <p>
                  Connect these to two parts of the catering stands. Then, fix
                  it:
                  <strong>bridge -&gt; catering stands</strong>.
                </p>
                <h4>Making It Stick: The Art of Repetition 🧠</h4>
                <p>
                  You&apos;ve created the connections, which is fantastic! Now, we
                  need to make sure they are stored firmly in your brain. The key
                  to this is
                  <strong>repetition through active recall</strong>.
                </p>
                <p>
                  Always repeat information by RECALLING it from memory. Just
                  re-reading from a page doesn&apos;t build the strong neural
                  pathways we need. In NFS, repetition is all about actively
                  recalling the information you&apos;ve stored.
                </p>
                <h5>An Example Repetition Schedule</h5>
                <p>
                  This is just a guideline, so feel free to adjust it based on
                  how complex the information is. The more challenging the
                  material, the more you&apos;ll want to repeat it.
                </p>
                <ol>
                  <li>
                    Control Check: Right after you&apos;ve finished memorizing a
                    batch of information, do a quick recall to check for any
                    mistakes or gaps. Fix anything you missed.
                  </li>
                  <li>
                    First Mental Repetition: About 1 hour after your control
                    check.
                  </li>
                  <li>
                    Second Repetition: About 3 hours after the first one.
                  </li>
                  <li>Third Repetition: About 6 hours after the second.</li>
                  <li>Fourth Repetition: The next day.</li>
                </ol>
                <p>
                  The goal is to build a habit of mentally reviewing newly
                  memorized data, especially during the first 3 or 4 days.
                </p>
                <h5>Repetition Technique #1: The Fast-View</h5>
                <p>
                  This technique is perfect for quickly reviewing large volumes
                  of information. The goal is to suppress your inner voice and
                  just
                  <strong>VIEW the images</strong>.
                </p>
                <p>
                  Practice this with the data you just learned. You should SEE:
                </p>
                <ul>
                  <li>Bus in the strap</li>
                  <li>Roller skates on the antenna</li>
                  <li>Loudspeaker with a lemur</li>
                  <li>Tuning scale with a swing bridge</li>
                  <li>Tuning handle with scales</li>
                  <li>Tone regulators with two reindeer</li>
                  <li>Fingerboard and a big bag of money</li>
                  <li>Pick-up and a willow with 3 diamonds</li>
                  <li>Bridge and catering stands</li>
                </ul>
                <p>
                  If you&apos;re having trouble quieting your inner voice, try
                  reciting a poem or counting from 1 to 100 while you &quot;page
                  through the images.&quot; You&apos;re just trying to occupy your
                  brain&apos;s speech center so the visual part can work without
                  interruption. As you get better at this, you&apos;ll be able to
                  view images much faster, about 1-3 support images per second.
                </p>
                <h5>Repetition Technique #2: Full Decoding</h5>
                <p>
                  Use this method during the first 3-4 days after you first
                  memorize something to really lock it in.
                </p>
                <p>
                  When you recall an association, examine it fully, see all the
                  images, and then
                  <strong>
                    intentionally name the original data out loud or in your head
                  </strong>
                  . You aren&apos;t naming the images (e.g., &quot;bus,&quot;
                  &quot;monitor&quot;); you&apos;re stating the information they
                  represent.
                </p>
                <p>
                  For example, when you see the bus on the strap, you&apos;ll scan
                  its parts and say, &quot;Monday&apos;s timetable: mathematics,
                  history, drawing, physical exercises, and literature.&quot;
                </p>
                <p>
                  Try to make your speech smooth and clear, without filler words
                  like &quot;um&quot; or &quot;so.&quot; The support images and encoding
                  images are just your tools; they don&apos;t need to be named,
                  just like you don&apos;t name the letters when you read a word.
                  Images are the language of your brain.
                </p>
                <h5>Repetition Technique #3: The Multi-Sensory Fix</h5>
                <p>
                  This technique is used to create strong, automatic (reflex)
                  connections between different parts of your brain. This is
                  especially useful when you&apos;re learning difficult new symbols,
                  foreign words, or names.
                </p>
                <p>
                  Here&apos;s how it works: You activate signals from different
                  senses in your imagination at the same time.
                </p>
                <p>
                  For example, to fix the number 36 (BoX), you would:
                </p>
                <ol>
                  <li>
                    Imagine the image of a <strong>box</strong> (visual
                    analyzer).
                  </li>
                  <li>
                    Mentally <strong>draw the number &quot;36&quot;</strong> on it
                    (movement analyzer).
                  </li>
                  <li>
                    Say to yourself <strong>&quot;thirty-six&quot;</strong> (speech
                    analyzer).
                  </li>
                </ol>
                <p>
                  For the examples in this lesson, you&apos;d use this technique for
                  the number codes. When you recall the dumbbell on the swing
                  bridge, you&apos;d imagine the dumbbell separately, draw &quot;703&quot; on
                  it, and say &quot;seven hundred three.&quot;
                </p>
                <p>
                  You don&apos;t need to do this for images chosen by symbolization
                  (like swing bridge for St. Petersburg) because those
                  connections are likely already strong in your brain.
                </p>
                <h4>Your Mission for This Lesson</h4>
                <ul>
                  <li>
                    Achieve complete memorization of all the exercises in this
                    lesson (from support images 1.1.1 to 1.2.4).
                  </li>
                  <li>
                    Practice the three repetition techniques whenever you have
                    some free time. Remember, repetition is always done from
                    memory!
                  </li>
                  <li>
                    A quick safety note: Don&apos;t do these deep focus exercises
                    while driving or in any other potentially risky situation,
                    like crossing the street. Also, avoid doing them right
                    before you fall asleep, as it can sometimes lead to a state
                    of self-hypnosis that might make it hard to wake up.
                  </li>
                  <li>
                    Continue practicing with number memorization drills. Try to
                    increase your volume to 40 numbers.
                  </li>
                </ul>
                <p>
                  You&apos;re doing great. Keep building those connections!
                </p>
              </section>
              <hr />
              <section id="lesson-15" className="scroll-mt-24">
                <h2>Lesson 15</h2>
                <h3>Precise Dates, Faces, and Phone Numbers</h3>
                <p>
                  Ready to add more powerful tools to your memory arsenal? In
                  this lesson, we&apos;re going to tackle precise dates, learn how to
                  remember faces and names, and master a system for phone
                  numbers.
                </p>
                <h4>Memorizing Precise Dates 📅</h4>
                <p>
                  The trick to memorizing precise dates is that we use different
                  types of alpha codes for each part of the date. This
                  makes them easy to recognize when we recall them later.
                </p>
                <ul>
                  <li>Year: A three-digit number alpha code.</li>
                  <li>Month Date: A two-digit number alpha code.</li>
                  <li>
                    Month Name: A specific alpha code for that month.
                  </li>
                </ul>
                <p>
                  When you see this combination of codes in an association, your
                  brain will instantly know you&apos;re looking at a precise date.
                </p>
                <h5>
                  1.2.5. September 25, 1396 - Battle of Nicopolis
                </h5>
                <p>
                  Support image: <strong>&quot;Output jack&quot; (1.2.5)</strong>
                </p>
                <p>
                  The information has four elements:
                  <strong>396, 25, September, and Nicopolis</strong>. Let&apos;s make
                  &quot;Nicopolis&quot; our association base.
                </p>
                <p>
                  To encode &quot;Nicopolis,&quot; let&apos;s break it down into two parts:
                  NIC and POL. This becomes NICkel and POLaroid. Imagine a
                  <strong>Polaroid camera made of nickel</strong>.
                </p>
                <p>
                  Now, let&apos;s select three parts of the Polaroid camera to
                  attach the rest of the information: the
                  <strong>peephole, flash, and picture ejector</strong>.
                </p>
                <ul>
                  <li>Peephole -&gt; Broken Capsule (396)</li>
                  <li>Flash -&gt; HaRe (25)</li>
                  <li>Picture ejector -&gt; Protractor (September)</li>
                </ul>
                <p>
                  See the whole association clearly in your mind, then fix it to
                  the support image:
                  <strong>Output jack -&gt; Nickel Polaroid Camera</strong>.
                </p>
                <h5>1.3.1. August 26, 1346 - Battle of Crecy</h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Alarm clock button&quot; (1.3.1)</strong>
                </p>
                <p>
                  Four elements:
                  <strong>346, 26, August, Crecy</strong>. &quot;Crecy&quot; will be our
                  base. Let&apos;s encode it as a
                  <strong>&quot;fleecy crab&quot; (CRab + fleECY)</strong>.
                </p>
                <p>Parts of the crab: claw, head, and shell.</p>
                <ul>
                  <li>Claw -&gt; Bronze Viper (346)</li>
                  <li>Head -&gt; TaPe (26)</li>
                  <li>Shell -&gt; Mustard (August)</li>
                </ul>
                <p>
                  Fix the association: <strong>button -&gt; crab</strong>.
                </p>
                <h5>1.3.2. June 15, 1389 - Battle of Kosovo</h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Alarm clock bell&quot; (1.3.2)</strong>
                </p>
                <p>
                  Four elements: <strong>389, 15, June, Kosovo</strong>. Let&apos;s
                  encode &quot;Kosovo&quot; as a <strong>&quot;Costume.&quot;</strong>
                </p>
                <p>Parts of the costume: Tie, jacket, and trousers.</p>
                <ul>
                  <li>Tie -&gt; BLaCkberry (389)</li>
                  <li>Jacket -&gt; Narcissus (15)</li>
                  <li>Trousers -&gt; American Flag (June, for Flag Day)</li>
                </ul>
                <p>
                  Fix the association: bell -&gt; costume. Remember to always
                  keep the sequence the same: the support image is always the
                  first image in the pair.
                </p>
                <h5>
                  1.3.3. October 12, 1492 - Columbus discovers America
                </h5>
                <p>
                  Support image: <strong>&quot;Dial&quot; (1.3.3)</strong>
                </p>
                <p>
                  Five elements:
                  <strong>492, 12, October, Columbus, America</strong>. Let&apos;s
                  transform &quot;Columbus&quot; into a <strong>&quot;Column&quot;</strong> for
                  our base.
                </p>
                <p>
                  Parts of the column: telamon (a sculpted male figure used as a
                  support), top part, thread, and foundation.
                </p>
                <ul>
                  <li>Telamon -&gt; ViCTual (492)</li>
                  <li>Top Part -&gt; aNTeater (12)</li>
                  <li>Thread -&gt; Ice (October)</li>
                  <li>Foundation -&gt; Statue of Liberty (America)</li>
                </ul>
                <p>
                  This time, try to do the connections directly in your
                  imagination as you read the pairs. This is called
                  <strong>direct information recording</strong>. After
                  visualizing the full association, fix it:
                  <strong>dial -&gt; column</strong>.
                </p>
                <h4>Memorizing Faces, Surnames, and Names 🧑</h4>
                <p>
                  This is a really fun one! We&apos;re going to use the Distinctive
                  Feature Technique.
                </p>
                <p>
                  Here&apos;s the science behind it: when we&apos;re just casually
                  looking at things, our brain often only registers the general
                  shape or contour of an object. It&apos;s like looking at a
                  low-resolution picture. That&apos;s why trying to memorize an
                  entire face directly can be tricky; the fine details get lost.
                </p>
                <p>
                  Instead, we&apos;re going to focus on
                  <strong>
                    one distinctive feature that makes a person or photo stand
                    out
                  </strong>
                  . This could be related to their job (a baker could be a
                  &quot;rolling pin&quot;) or something from a photo that catches your
                  eye.
                </p>
                <p>
                  The amazing thing is, you don&apos;t have to force the connection
                  between the face and the feature. When you look at the photo
                  and intentionally note the feature, your brain perceives them
                  at the same time and automatically creates the link! A couple
                  of seconds of focused attention is all it takes.
                </p>
                <p>
                  Now, we can just memorize the sequence of distinctive
                  features. When you recall the feature, your brain will
                  automatically generate the image of the face connected to it.
                  It&apos;s that simple!
                </p>
                <p>
                  Let&apos;s try it. Look at each portrait, pay attention to the
                  selected distinctive feature, and then connect that feature to
                  the support image.
                </p>
                <h5>
                  1.3.4. Distinctive feature: &quot;Earring&quot;. Louisa May Alcott
                </h5>
                <p>
                  Support image: <strong>&quot;Clock hand&quot; (1.3.4)</strong>
                </p>
                <p>Connection: Clock hand -&gt; Earring</p>
                <h5>
                  1.3.5. Distinctive feature: &quot;Hair&quot;. Holly Marie Combs
                </h5>
                <p>
                  Support image: <strong>&quot;Clock stand&quot; (1.3.5)</strong>
                </p>
                <p>Connection: Clock stand -&gt; Hair</p>
                <h5>
                  1.4.1. Distinctive feature: &quot;Beard&quot;. Brian Michael Cox
                </h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Teakettle&apos;s handle&quot; (1.4.1)</strong>
                </p>
                <p>Connection: Handle -&gt; Beard</p>
                <h5>
                  1.4.2. Distinctive feature: &quot;Cap&quot;. George Washington
                  Carver
                </h5>
                <p>
                  Support image: <strong>&quot;Lid&quot; (1.4.2)</strong>
                </p>
                <p>Connection: Lid -&gt; Cap</p>
                <h5>
                  1.4.3. Distinctive feature: &quot;Shoulders&quot;. Nancy Jessica
                  Parker
                </h5>
                <p>
                  Support image: <strong>&quot;Whistle&quot; (1.4.3)</strong>
                </p>
                <p>Connection: Whistle -&gt; Shoulders</p>
                <h5>
                  1.4.4. Distinctive feature: &quot;Bangs&quot;. Pamela Sue Martin
                </h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Teakettle&apos;s spout&quot; (1.4.4)</strong>
                </p>
                <p>Connection: Spout -&gt; Bangs</p>
                <h5>
                  1.4.5. Distinctive feature: &quot;Tie&quot;. Steven Curtis Chapman
                </h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Teakettle&apos;s body&quot; (1.4.5)</strong>
                </p>
                <p>Connection: Body -&gt; Tie</p>
                <h5>1.5.1. Distinctive feature: &quot;Ear&quot;. Francis Ford Coppola</h5>
                <p>
                  Support image: <strong>&quot;Spout&quot; (1.5.1)</strong>
                </p>
                <p>Connection: Spout -&gt; Ear</p>
                <h4>Connecting Names to the Faces</h4>
                <p>
                  Now we&apos;re going to connect the names to the distinctive
                  features we just memorized. The distinctive feature is
                  incredibly versatile and serves three functions:
                </p>
                <ol>
                  <li>It triggers the memory of the person&apos;s face.</li>
                  <li>
                    It can be easily memorized in a sequence on our support
                    images.
                  </li>
                  <li>
                    It acts as a hook to connect additional information, like
                    their name.
                  </li>
                </ol>
                <p>
                  We&apos;ll treat the full name as one information message. Since
                  first and middle names often repeat, they act as figurative
                  codes (association elements). The
                  <strong>last name will always be the association base</strong>.
                </p>
                <p>
                  Let&apos;s connect the names to the features you just learned.
                </p>
                <h5>
                  1.3.4. (Clock hand) -&gt; &quot;Earring&quot;. Louisa May Alcott
                </h5>
                <ul>
                  <li>Alcott (base) -&gt; fALCON</li>
                  <li>Louisa -&gt; LOUse (imagine a very big louse)</li>
                  <li>
                    May -&gt; Civil War Memorial (a standard alpha code)
                  </li>
                  <li>
                    Association: A falcon has a louse on its back, and the Civil
                    War Memorial is on the louse&apos;s head.
                  </li>
                  <li>
                    Final Connection: earring -&gt; louse (the base of the name
                    association).
                  </li>
                </ul>
                <h5>
                  1.3.5. (Clock stand) -&gt; &quot;Hair&quot;. Holly Marie Combs
                </h5>
                <ul>
                  <li>
                    Combs (base) -&gt; cataCOMBS (an underground tunnel, maybe
                    with a skeleton)
                  </li>
                  <li>Holly -&gt; &quot;Hollywood&quot; sign</li>
                  <li>Marie -&gt; MARInated Broccoli</li>
                  <li>
                    Association: The &quot;Hollywood&quot; sign has marinated broccoli
                    on the &quot;H&quot; and a skeleton inside the &quot;O.&quot;
                  </li>
                  <li>Final Connection: hair -&gt; &quot;Hollywood&quot; sign.</li>
                </ul>
                <h5>1.4.1. (Handle) -&gt; &quot;Beard&quot;. Brian Michael Cox</h5>
                <ul>
                  <li>Cox (base) -&gt; fox</li>
                  <li>Brian -&gt; BRIAr (or brier berry)</li>
                  <li>Michael -&gt; Michael Jackson&apos;s shining glove</li>
                  <li>
                    Association: A fox is holding a brier berry, and Michael
                    Jackson&apos;s glove is on top of the berry.
                  </li>
                  <li>Final Connection: a brier berry in the beard.</li>
                </ul>
                <h5>
                  1.4.2. (Lid) -&gt; &quot;Cap&quot;. George Washington Carver
                </h5>
                <ul>
                  <li>Carver (base) -&gt; woodcarver (or wood cutter)</li>
                  <li>George -&gt; piGEOn with a baRGE for a beak</li>
                  <li>Washington -&gt; White House building</li>
                  <li>
                    Association: A woodcutter has a pigeon on his head (with a
                    barge for a beak), and the White House is on the pigeon&apos;s
                    head.
                  </li>
                  <li>Final Connection: Place the pigeon in the cap.</li>
                </ul>
                <h5>
                  1.4.3. (Whistle) -&gt; &quot;Shoulders&quot;. Nancy Jessica Parker
                </h5>
                <ul>
                  <li>Parker (base) -&gt; &quot;no parking&quot; sign</li>
                  <li>Nancy -&gt; fiNANCial (a pack of banknotes)</li>
                  <li>Jessica -&gt; JESter</li>
                  <li>
                    Association: A jester is sitting on a pack of banknotes, and
                    the pack is pierced by a &quot;no parking&quot; sign.
                  </li>
                  <li>
                    Final Connection: a pack of banknotes on a shoulder.
                  </li>
                </ul>
                <h5>1.4.4. (Spout) -&gt; &quot;Bangs&quot;. Pamela Sue Martin</h5>
                <ul>
                  <li>Martin (base) -&gt; Martini</li>
                  <li>Pamela -&gt; bra (symbolizing Pamela Anderson)</li>
                  <li>Sue -&gt; tisSUE</li>
                  <li>
                    Association: A martini bottle has a bra on it, with a piece
                    of tissue on one side.
                  </li>
                  <li>Final Connection: bangs + bra.</li>
                </ul>
                <h5>
                  1.4.5. (Body) -&gt; &quot;Tie&quot;. Steven Curtis Chapman
                </h5>
                <ul>
                  <li>
                    Chapman (base) -&gt; man made of clay with a chap (crack) in
                    the middle
                  </li>
                  <li>Steven -&gt; seven (a plastic number seven)</li>
                  <li>Curtis -&gt; curtains</li>
                  <li>
                    Association: A clay man is holding a plastic seven with
                    curtains draped over it.
                  </li>
                  <li>Final Connection: tie + &quot;seven&quot;.</li>
                </ul>
                <h5>1.5.1. (Spout) -&gt; &quot;Ear&quot;. Francis Ford Coppola</h5>
                <ul>
                  <li>Coppola (base) -&gt; cupola (a dome)</li>
                  <li>Francis -&gt; France (Eiffel Tower)</li>
                  <li>Ford -&gt; car</li>
                  <li>
                    Association: A cupola is balanced on a car, which is on top
                    of the Eiffel Tower.
                  </li>
                  <li>Final Connection: The Eiffel Tower is in the ear.</li>
                </ul>
                <p>
                  Take a moment to recall these images. Don&apos;t try to memorize
                  the names directly! Trust the images. With use, the names will
                  become second nature, but the image structure will always be
                  there to ensure perfect recall.
                </p>
                <h4>Memorizing Phone Numbers 📱</h4>
                <p>
                  When memorizing phone numbers, the person or organization the
                  number belongs to is
                  <strong>always the association base</strong>. The numbers
                  themselves are the elements.
                </p>
                <p>
                  We&apos;ll break any string of numbers into combinations of three-
                  and two-digit numbers. You must have your two-digit number
                  codes learned by heart. Three-digit codes will become familiar
                  over time as you use them.
                </p>
                <p>
                  If you need to encode a three-digit number on the fly, you can
                  always modify a two-digit code. For example:
                </p>
                <ul>
                  <li>126 -&gt; 1 + 26 (TaPe). The &quot;1&quot; is just added.</li>
                  <li>235 -&gt; two 35s (two BeeRs).</li>
                  <li>337 -&gt; three 37s (three BeDs).</li>
                </ul>
                <p>
                  Or, for numbers 500 and up, you can use an adjective that
                  starts with the same sound as the first digit:
                </p>
                <ul>
                  <li>535 -&gt; Filthy BeeR (5 + 35)</li>
                  <li>770 -&gt; Shining DoMino (7 + 70)</li>
                  <li>881 -&gt; Giant GauNtlet (8 + 81)</li>
                </ul>
                <p>
                  While these on-the-fly methods work, it&apos;s best to use the
                  standard NeuroFlow codes for consistency.
                </p>
                <h5>1.5.2. &quot;Ward&quot; cinema - 339-26-00</h5>
                <p>
                  Support image:
                  <strong>&quot;Pump&apos;s Top Handle&quot; (1.5.2)</strong>
                </p>
                <p>Base: &quot;Ward&quot; -&gt; War -&gt; tank.</p>
                <p>Parts of the tank: gun, top, and back.</p>
                <ul>
                  <li>Gun -&gt; BoBCat (339)</li>
                  <li>Top -&gt; TaPe (26)</li>
                  <li>Back -&gt; two casks (00)</li>
                </ul>
                <p>Final Connection: Pump&apos;s Top Handle -&gt; Tank.</p>
                <h5>1.5.3. &quot;Ankar&quot; cinema - 123-77-58</h5>
                <p>
                  Support image: <strong>&quot;Pumps&apos; top&quot; (1.5.3)</strong>
                </p>
                <p>Base: &quot;Ankar&quot; -&gt; hangar.</p>
                <p>
                  Parts of the hangar: gates, roof, and back entrance.
                </p>
                <ul>
                  <li>Gates -&gt; NoTeBook (123)</li>
                  <li>Roof -&gt; DiSh (77)</li>
                  <li>Back entrance -&gt; FiLm (58)</li>
                </ul>
                <p>Final Connection: Pumps&apos; top -&gt; hangar.</p>
                <h5>1.5.4. &quot;Paradise&quot; cinema - 309-54-35</h5>
                <p>
                  Support image: <strong>&quot;Pump&apos;s Stand&quot; (1.5.4)</strong>
                </p>
                <p>Base: &quot;Paradise&quot; -&gt; coconut tree.</p>
                <p>Parts of the tree: top, middle, and bottom.</p>
                <ul>
                  <li>Top -&gt; Bronze MiCe (309)</li>
                  <li>Middle -&gt; RaKe (54)</li>
                  <li>Bottom -&gt; BeeR (35)</li>
                </ul>
                <p>Final Connection: Stand -&gt; coconut tree.</p>
                <h5>1.5.5. &quot;Beach&quot; cinema - 677-90-83</h5>
                <p>
                  Support image: <strong>&quot;Pumps&apos; Handle&quot; (1.5.5)</strong>
                </p>
                <p>Base: &quot;Beach&quot; -&gt; beach umbrella.</p>
                <p>
                  Parts of the umbrella: top, metal spokes, and metal pipe.
                </p>
                <ul>
                  <li>Top -&gt; PuDDing (677)</li>
                  <li>Spokes -&gt; CaMera (90)</li>
                  <li>Metal Pipe -&gt; GoBlet (83)</li>
                </ul>
                <p>Final Connection: Pump&apos;s Handle -&gt; beach umbrella.</p>
                <h4>Your Mission for This Lesson</h4>
                <ul>
                  <li>
                    Achieve flawless recall of all the information you&apos;ve fixed
                    on support images 1.1.1 to 1.5.5.
                  </li>
                  <li>
                    Practice the three repetition techniques throughout the day
                    with this new information. Your goal is to be able to scroll
                    through the images freely in your mind and read the
                    information back without any hesitation.
                  </li>
                  <li>
                    Continue your number drills. Let&apos;s increase the amount to
                    50 numbers.
                  </li>
                </ul>
                <p>
                  You&apos;re building an incredible mental library. Keep up the
                  amazing work!
                </p>
              </section>
              <hr />
              <section id="lesson-16" className="scroll-mt-24">
                <h2>Lesson 16</h2>
                <h3>Addresses, License Plates, Birthdays, and Anecdotes</h3>
                <p>
                  Let&apos;s get ready to store even more practical information. First,
                  let&apos;s quickly reactivate the support images we&apos;ll be using
                  for this lesson.
                </p>
                <p>Quick Visualization Practice:</p>
                <p>
                  Picture your Door. Now, focus your attention on the
                  <strong>Peephole</strong>. Remember the sequence connected to
                  it:
                  <strong>
                    fire-extinguisher, headphones, TV-Set, table lamp, and a
                    flower in a pot
                  </strong>
                  .
                </p>
                <p>
                  Now, quickly visualize the parts for each of those images:
                </p>
                <ul>
                  <li>
                    Fire-extinguisher: Bottom pipe, Top pipe, Top part, Push
                    handle, Metal ring.
                  </li>
                  <li>
                    Headphones: Upper arc, Speaker, Wire, Plastic part of jack,
                    Jack.
                  </li>
                  <li>
                    TV-Set: Double antenna, Screen, Buttons, Stand, Power jack.
                  </li>
                  <li>
                    Table lamp: Lampshade, Light Bulb, Electric unit, Stand,
                    Foundation.
                  </li>
                  <li>
                    A flower in a pot: Big leaf, Stem, Soil, Pot, Roots.
                  </li>
                </ul>
                <p>Great! Your mind is primed and ready to go.</p>
                <h4>Memorizing Addresses 🏠</h4>
                <h5>
                  2.1.1. Dental clinic № 56, Chromova Street, 9/2
                </h5>
                <p>
                  Support image: <strong>&quot;Bottom pipe&quot; (2.1.1)</strong>
                </p>
                <p>
                  This information has 5 elements:
                  <strong>
                    dental clinic, 56, Chromova, 9, 2
                  </strong>. The most concrete image, &quot;Dental clinic,&quot; will be
                  our association base. Let&apos;s represent it with a dentist&apos;s
                  <strong>armchair</strong>.
                </p>
                <p>Images for the elements:</p>
                <ul>
                  <li>56 - eaRPiece</li>
                  <li>Chromova -&gt; chrome fork</li>
                  <li>9 - Cookie</li>
                  <li>2 - Hair</li>
                </ul>
                <p>
                  Parts of the armchair: head pillow, back, elbow pillows, and
                  foot place.
                </p>
                <p>Now, connect them:</p>
                <ul>
                  <li>Head pillow -&gt; earpiece</li>
                  <li>Back -&gt; chrome fork</li>
                  <li>Elbow pillows -&gt; cookie</li>
                  <li>Foot place -&gt; hair</li>
                </ul>
                <p>
                  Finally, fix the base to the support image:
                  <strong>bottom pipe -&gt; armchair</strong>.
                </p>
                <h5>
                  2.1.2. &quot;Vasenar&quot; company, lighter service and refilling,
                  Warsaw highway, 78
                </h5>
                <p>
                  Support image: <strong>&quot;Top pipe&quot; (2.1.2)</strong>
                </p>
                <p>
                  Four elements:
                  <strong>Vasenar, lighter service, Warsaw, 78</strong>. Let&apos;s
                  use &quot;lighter service&quot; as the base, represented by a
                  <strong>lighter</strong>.
                </p>
                <p>Images for the elements:</p>
                <ul>
                  <li>Vasenar -&gt; VASE + NARcissus</li>
                  <li>Warsaw -&gt; war saw (a camouflage-colored saw)</li>
                  <li>78 - DOG</li>
                </ul>
                <p>Parts of the lighter: Wheel, button, body.</p>
                <p>Let&apos;s connect:</p>
                <ul>
                  <li>Wheel -&gt; VASE with a NARcissus</li>
                  <li>Button -&gt; war saw</li>
                  <li>Body -&gt; dog</li>
                </ul>
                <p>
                  Fix it: <strong>top pipe -&gt; lighter</strong>.
                </p>
                <h4>License Plate Numbers 🚗</h4>
                <h5>2.1.3. Richard Lee Bell, &quot;Ipr 232&quot;</h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Top extinguisher&apos;s part&quot; (2.1.3)</strong>
                </p>
                <p>
                  Five elements:
                  <strong>Richard, Lee, Bell, Ipr, 232</strong>. Let&apos;s make
                  Richard the base.
                </p>
                <p>Encoding the elements:</p>
                <ul>
                  <li>
                    Richard (base) -&gt; rich (sack of money) + hard (hard
                    drive). Imagine a hard drive sitting on a sack of money. This
                    is our combined base.
                  </li>
                  <li>Lee -&gt; LEEk</li>
                  <li>Bell -&gt; a bell</li>
                  <li>Ipr -&gt; LePRechaun</li>
                  <li>232 -&gt; auToBaHn</li>
                </ul>
                <p>
                  Now, connect the elements to the parts of our combined base:
                </p>
                <p>On the sack of money:</p>
                <ul>
                  <li>Top of sack -&gt; leek (Lee)</li>
                  <li>Middle of sack -&gt; bell (Bell)</li>
                </ul>
                <p>On the hard drive:</p>
                <ul>
                  <li>Power cable slot -&gt; leprechaun (lpr)</li>
                  <li>Metal part -&gt; autobahn (232)</li>
                </ul>
                <p>
                  Fix the association:{' '}
                  <strong>Top extinguisher&apos;s part -&gt; sack of money</strong>.
                </p>
                <h5>
                  2.1.4. Random car. Distinctive feature - &quot;Dice on the front
                  window&quot;, number - &quot;c 612 lw&quot;.
                </h5>
                <p>
                  Support image: <strong>&quot;Push handle&quot; (2.1.4)</strong>
                </p>
                <p>
                  Since all cars look pretty similar, it&apos;s best to connect the
                  license plate number to a
                  <strong>
                    distinctive feature of the car, just like we did with faces
                  </strong>
                  . Here, the feature is the dice.
                </p>
                <p>
                  So, our information is: dice on the window, clw, 612. The
                  <strong>Dice</strong> will be our base.
                </p>
                <p>Images for the elements:</p>
                <ul>
                  <li>clw -&gt; CLoWn</li>
                  <li>612 -&gt; PaNTies</li>
                </ul>
                <p>Parts of the Dice: upper surface and side.</p>
                <p>Connect them:</p>
                <ul>
                  <li>Upper surface -&gt; CLoWn (clw)</li>
                  <li>Side -&gt; PaNTies (612)</li>
                </ul>
                <p>
                  Fix it: <strong>Push handle -&gt; dice</strong>.
                </p>
                <h4>Birthdays 🎂</h4>
                <h5>2.1.5. SEPTEMBER: 15 - Kristine, 28 - Peter</h5>
                <p>
                  Support image: <strong>&quot;Metal ring&quot; (2.1.5)</strong>
                </p>
                <p>
                  This information is all alpha codes. So, the support
                  image,
                  <strong>&quot;Metal ring,&quot;</strong> will be our main base. First,
                  let&apos;s mark this base with the month. The code for September
                  is a
                  <strong>Protractor</strong>. So, connect: metal ring -&gt;
                  Protractor. This tells us all the information here relates to
                  September.
                </p>
                <p>
                  But now we&apos;ve used our image and still have four more elements
                  to store! When this happens, we use the
                  <strong>Free Association Technique</strong>.
                </p>
                <h5>The Free Association Technique</h5>
                <p>
                  This is a clever way to quickly generate extra support images.
                  Your brain already has tons of stable connections between
                  images (like teaspoon -&gt; cup -&gt; saucer -&gt; jam). We can use
                  these pre-existing links as temporary hooks without having to
                  memorize them on purpose.
                </p>
                <p>
                  For our &quot;Metal ring,&quot; let&apos;s pull up a free association:
                  <strong>pliers</strong>.
                </p>
                <p>
                  We can split the <strong>pliers</strong> into a Top part and a
                  Bottom part.
                </p>
                <p>The Top part will hold &quot;15 - Kristine.&quot;</p>
                <p>The Bottom part will hold &quot;28 - Peter.&quot;</p>
                <p>Now create the connections:</p>
                <p>On the Top part of the pliers:</p>
                <ul>
                  <li>
                    Connect <strong>NaRcissus</strong> (15)
                  </li>
                  <li>
                    Connect a <strong>cross</strong> (for Kristine)
                  </li>
                </ul>
                <p>On the Bottom part of the pliers:</p>
                <ul>
                  <li>
                    Connect a <strong>HeLmet</strong> (28)
                  </li>
                  <li>
                    Connect a <strong>hook</strong> (for Peter Pan)
                  </li>
                </ul>
                <p>
                  When you recall, you&apos;ll see the Protractor on the Metal ring
                  (September). That will trigger the image of pliers, which then
                  reveals the two birthday associations.
                </p>
                <h5>2.2.1. JULY: 11 - Tom, 17 - Jordan</h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Headphones upper arc&quot; (2.2.1)</strong>
                </p>
                <p>
                  Mark the base for the month: The code for July is Firework.
                  Connect
                  <strong>Headphones upper arc -&gt; firework</strong>.
                </p>
                <p>
                  Use Free Association to get two new bases from the arc:
                  <strong>head and mouth</strong>.
                </p>
                <p>&quot;Head&quot; will hold &quot;11 - Tom.&quot;</p>
                <p>&quot;Mouth&quot; will hold &quot;17 - Jordan.&quot;</p>
                <p>Connect on the &quot;head&quot;:</p>
                <ul>
                  <li>Forehead -&gt; oNioN (11)</li>
                  <li>Cheek -&gt; animated cat (Tom &amp; Jerry)</li>
                </ul>
                <p>Connect on the &quot;mouth&quot;:</p>
                <ul>
                  <li>Teeth -&gt; NeeDle (17)</li>
                  <li>Tongue -&gt; basketball (Jordan)</li>
                </ul>
                <h5>
                  2.2.2. MARCH: 3 - Maria, 13 - Brandon Lee, 17 - Spears, 19 -
                  &quot;Crystal&quot;, 21 – James Stone, 24 - Bruce
                </h5>
                <p>
                  Support image: <strong>&quot;Speaker&quot; (2.2.2)</strong>
                </p>
                <p>
                  Mark for the month: The code for March is an Egg. Connect
                  <strong>Speaker -&gt; Egg</strong>.
                </p>
                <p>
                  Use Free Association to get six new images from &quot;Speaker&quot;:
                  <strong>
                    ear, earring, jewel box, inside the box, keyhole, key
                  </strong>
                  .
                </p>
                <p>Now, create the 6 associations:</p>
                <ul>
                  <li>
                    On the <strong>&quot;Ear&quot;</strong>: Bull (3) and MARIjuana
                    (Maria)
                  </li>
                  <li>
                    On the <strong>&quot;Earring&quot;</strong>: NiBlick (13), BRANDY
                    (Brandon), LEEK (Lee)
                  </li>
                  <li>
                    On the <strong>&quot;Jewel box&quot;</strong>: NeeDle (17) and a
                    SPEAR (Spears)
                  </li>
                  <li>
                    On the <strong>&quot;Inside&quot;</strong>: NeCktie (19) and a
                    crystal (Crystal)
                  </li>
                  <li>
                    On the <strong>&quot;Keyhole&quot;</strong>: HaNd (21), JAMb (James),
                    and a stone (Stone)
                  </li>
                  <li>
                    On the <strong>&quot;Key&quot;</strong>: ToWel (24) and a BRUsh
                    (Bruce)
                  </li>
                </ul>
                <h4>Memorizing Anecdotes and Jokes 😂</h4>
                <p>
                  Anecdotes are one of the simplest types of text to memorize.
                  You don&apos;t need to get hung up on memorizing them word-for-word.
                  In fact, you shouldn&apos;t!
                </p>
                <p>
                  Trying to memorize text word-for-word goes against the natural
                  way your memory works.
                </p>
                <p>
                  Your brain naturally remembers the gist of a story based on
                  the visual images it creates. When you retell a story, you&apos;re
                  explaining the core concept, not reciting a script. This
                  &quot;concept&quot; is the combination of spatially organized visual
                  images that pop into your head when you hear the words.
                </p>
                <h5>The Information Compression Method</h5>
                <p>
                  To memorize a text like a joke, we first need to &quot;compress&quot;
                  it into a single, memorable visual image.
                </p>
                <p>Let&apos;s take this anecdote:</p>
                <blockquote>
                  &quot;What is the best way to teach a girl to swim? Gently hold
                  her waist with your left hand, take her left hand and hold it
                  firmly, then... Idiot! I am speaking about my sister! Why
                  didn&apos;t you tell me so straight away? Just push her off the
                  bridge!&quot;
                </blockquote>
                <p>
                  Find the Core Concept: First, name the anecdote. The essence
                  here is &quot;How to teach your sister to swim.&quot;
                </p>
                <p>
                  Represent with an Image: Now, turn that concept into a
                  powerful, informative visual image. For this joke, a
                  &quot;Ring-buoy&quot; or life preserver is perfect. It captures the
                  ideas of swimming, danger, and sisters all in one.
                </p>
                <p>
                  The key is that you must do this encoding process yourself.
                  Only you know which images will be most effective at
                  triggering the full anecdote in your mind.
                </p>
                <p>
                  To save on support images, we&apos;ll memorize five anecdotes on
                  a single support image by chaining their representative images
                  together.
                </p>
                <h5>2.2.3. Anecdote Set 1</h5>
                <p>
                  Support image: <strong>&quot;Headphone wire&quot; (2.2.3)</strong>
                </p>
                <ul>
                  <li>
                    Anecdote 1 (Stingy Scotsman): A table lamp with a lampshade
                    in a Burberry/tartan pattern.
                  </li>
                  <li>
                    Anecdote 2 (Australia Phone Call): A kangaroo with a
                    megaphone.
                  </li>
                  <li>Anecdote 3 (Teach Sister to Swim): A life-buoy.</li>
                  <li>
                    Anecdote 4 (Two Dancing Hippos): Two hippos dancing.
                  </li>
                  <li>Anecdote 5 (Late Secretary): A broken heart.</li>
                </ul>
                <p>
                  Now, create a chain:
                  <strong>
                    Wire -&gt; table lamp -&gt; kangaroo -&gt; life-buoy -&gt; two
                    hippos -&gt; broken heart
                  </strong>
                  .
                </p>
                <h5>2.2.4. Anecdote Set 2</h5>
                <p>
                  Support image:{' '}
                  <strong>&quot;Plastic jack part&quot; (2.2.4)</strong>
                </p>
                <ul>
                  <li>
                    Anecdote 1 (Created Heaven &amp; Earth): A straightjacket.
                  </li>
                  <li>Anecdote 2 (I spill more): An empty glass.</li>
                  <li>
                    Anecdote 3 (Polite chemist): A medicine bottle with a poison
                    symbol.
                  </li>
                  <li>Anecdote 4 (Angel in boots): An angel wearing boots.</li>
                  <li>
                    Anecdote 5 (New Year on May 30): A calendar showing May 30.
                  </li>
                </ul>
                <p>
                  Create the chain:
                  <strong>
                    Plastic jack part -&gt; straightjacket -&gt; empty glass -&gt;
                    poison bottle -&gt; angel in boots -&gt; calendar
                  </strong>
                  .
                </p>
                <h4>Your Mission for This Lesson</h4>
                <ul>
                  <li>
                    Achieve flawless recall of all the information from this
                    lesson. Make sure you can remember the sequence of images
                    perfectly.
                  </li>
                  <li>
                    Master the three repetition techniques with all the data
                    you&apos;ve learned so far (from 1.1.1 to 2.2.4). Your goal is
                    to move freely through your support images and read the
                    information from them without effort.
                  </li>
                  <li>
                    Continue your number drills. Let&apos;s bump it up to 60
                    numbers.
                  </li>
                </ul>
                <p>
                  You&apos;re building some serious mental muscle. Keep it up!
                </p>
              </section>
              <hr />
              <section id="lesson-17" className="scroll-mt-24">
                <h2>Lesson 17</h2>
                <h3>Geographical Names and Technical Terms</h3>
                <p>
                  Welcome back! In this lesson, we&apos;re going to level up by
                  learning how to memorize lists of names and, more importantly,
                  technical terms along with their definitions. This is where
                  the NeuroFlow System really starts to shine.
                </p>
                <h4>Geographical Names 🌍</h4>
                <p>
                  Let&apos;s say you want to memorize a long list, like the major
                  rivers of South America. You could put each river on its own
                  support image, but that would use up your images pretty
                  quickly!
                </p>
                <p>
                  To be more efficient, we can group them into an
                  <strong>information block</strong> and fix the entire block to
                  a single support image. The simplest way to do this is to
                  connect the images representing each name in a sequence.
                </p>
                <p>
                  We&apos;ll use the
                  <strong>&quot;Link Method&quot; technique</strong>, where you connect
                  the base image of one name to a part of the base image
                  from the previous name, creating a chain.
                </p>
                <h5>
                  2.2.5. Rivers of South America: Amazon, Madeira, Atrato,
                  Tocantins, Magdalena, Rio Negro, Paraná, Uruguay, Orinoco, and
                  Sao Francisco.
                </h5>
                <p>
                  Support image: <strong>&quot;Jack&quot; (2.2.5)</strong>
                </p>
                <p>
                  First, let&apos;s transform each river name into a memorable
                  image (our association bases).
                </p>
                <ul>
                  <li>Amazon -&gt; a female warrior</li>
                  <li>
                    Madeira -&gt; MADE in IRAq (imagine a Saddam Hussein statue
                    with a big &quot;Made in Iraq&quot; label on it)
                  </li>
                  <li>Atrato -&gt; hATRAck + TOe (a toe on a hatrack)</li>
                  <li>Tocantins -&gt; TOy CANTeen</li>
                  <li>
                    Magdalena -&gt; MAGnet + gALENA (a soft, blue-gray mineral)
                  </li>
                  <li>Rio Negro -&gt; RIce + NEGRO (black rice)</li>
                  <li>Paraná -&gt; piranha</li>
                  <li>Uruguay -&gt; dURUm (a type of wheat) + GUAva</li>
                  <li>Orinoco -&gt; Oreo cookies</li>
                  <li>
                    Sao Francisco -&gt; SAfe + FRANCE (Eiffel Tower in a safe)
                  </li>
                </ul>
                <p>
                  Now, let&apos;s connect these bases using the &quot;Link Method&quot;
                  technique. You&apos;ll link them in pairs, zooming in on a part
                  of the first image to attach the second one.
                </p>
                <ul>
                  <li>
                    Amazon + Madeira: In the Amazon warrior&apos;s nose, place the
                    Saddam Hussein statue.
                  </li>
                  <li>
                    Madeira + Atrato: On the statue&apos;s medal, place a hat-rack.
                  </li>
                  <li>
                    Atrato + Tocantins: On the hat-rack, hang a toy canteen.
                  </li>
                  <li>
                    Tocantins + Magdalena: On the canteen&apos;s spout, place a
                    magnet made from galena.
                  </li>
                  <li>
                    Magdalena + Rio Negro: On the magnet, place some black
                    rice.
                  </li>
                  <li>Rio Negro + Paraná: On the rice, place a piranha.</li>
                  <li>
                    Paraná + Uruguay: In the piranha&apos;s mouth, place some durum
                    wheat.
                  </li>
                  <li>
                    Uruguay + Orinoco: On the durum wheat, place an Oreo cookie.
                  </li>
                  <li>
                    Orinoco + Sao-Francisco: Inside the Oreo cookie, place a
                    safe.
                  </li>
                </ul>
                <p>
                  Finally, connect the
                  <strong>
                    first name in the sequence to our main support image
                  </strong>
                  : headphone jack -&gt; Amazon warrior.
                </p>
                <p>
                  Now, walk through that chain in your mind and recreate the
                  list of river names.
                </p>
                <h4>Terms and Their Interpretations 🔬</h4>
                <p>
                  Memorizing terms is a bit trickier than just memorizing names,
                  because we need to remember both the
                  <strong>
                    word itself (pronunciation) and its meaning (interpretation)
                  </strong>
                  .
                </p>
                <p>
                  Let&apos;s use ten astronomy terms as our example.
                </p>
                <h5>
                  2.3.1. ECLIPTIC is the apparent path of the Sun during a year
                  as seen from Earth or a plane of the Earth&apos;s rotation around
                  the Sun.
                </h5>
                <p>
                  Support image: <strong>&quot;Double antenna&quot; (2.3.1)</strong>
                </p>
                <p>There are three steps to this process:</p>
                <ol>
                  <li>
                    Encode the Term&apos;s Sound: Transform the word &quot;Ecliptic&quot;
                    into an image. Let&apos;s use
                    <strong>E + CLIP</strong>, which can be a videocassette with a
                    big letter &quot;E&quot; on it.
                  </li>
                  <li>
                    Fix it to the Support Image: Connect this image to our
                    support image: Double antenna -&gt; videocassette. This locks
                    in the term&apos;s name and its place in our memory system.
                  </li>
                  <li>
                    Create &quot;Concept Associations&quot; for the Meaning: Now, we
                    create one or more separate scenes that explain the
                    definition. The key is that the image representing the term
                    (our videocassette) must appear in each of these scenes.
                    These concept associations are
                    <strong>
                      not attached to a support image; they are linked directly
                      to the term&apos;s image
                    </strong>
                    .
                  </li>
                </ol>
                <p>
                  Concept Scene 1: Imagine the horizon. On the left, see the
                  year &quot;2005&quot; written, and on the right, &quot;2006.&quot; Now, see our
                  videocassette moving slowly across the sky in an arc. This
                  picture represents &quot;annual trajectory of the Sun.&quot;
                </p>
                <p>
                  Concept Scene 2: Imagine a thin, flat disc with the Sun in the
                  middle. See the videocassette moving around the edge of the
                  disc. This picture represents &quot;the plane of the Earth&apos;s
                  rotation around the Sun.&quot;
                </p>
                <p>
                  When you recall &quot;Double antenna,&quot; you&apos;ll see the
                  videocassette. This image then triggers the two concept
                  scenes, allowing you to explain the full definition of
                  &quot;Ecliptic.&quot;
                </p>
                <p>
                  Let&apos;s memorize the rest of the terms using the same method.
                </p>
                <h5>
                  2.3.2. CEPHEID is a type of pulsating star that regularly
                  changes its brilliance over a period of several days.
                </h5>
                <p>Support Image: &quot;Screen&quot; (2.3.2)</p>
                <p>
                  Term Image: &quot;Cepheid&quot; -&gt; SCEPtre + EIDer (a type of duck). A
                  scepter with a metal duck on top.
                </p>
                <p>Fixation: Scepter on the TV screen.</p>
                <p>
                  Concept Association: A star is pulsating (shining brightly,
                  then dimming). On the star, you see the scepter with the eider
                  duck.
                </p>
                <h5>
                  2.3.3. PULSAR is a neutron star that radiates a fast sequence
                  of radio waves.
                </h5>
                <p>Support Image: &quot;Buttons&quot; (2.3.3)</p>
                <p>
                  Term Image: &quot;Pulsar&quot; -&gt; pulse -&gt; a medical display showing a
                  heartbeat.
                </p>
                <p>Fixation: A heartbeat display on the TV button.</p>
                <p>
                  Concept Association: Imagine a thRONE decorated with a STAR
                  and covered in NEUrons (neutron star). An antenna on the
                  throne is radiating radio waves. The{' '}
                  <strong>heartbeat display</strong> is sitting on the throne.
                </p>
                <h5>
                  2.3.4. PROTUBERANCE is a stream of hot gas, similar to a flame,
                  coming out from the Sun&apos;s surface.
                </h5>
                <p>Support Image: &quot;Stand&quot; (2.3.4)</p>
                <p>
                  Term Image: &quot;Protuberance&quot; -&gt; PROjector + TUBE + RANCE
                  (range -&gt; cowboy hat). A projector with a tube on its back
                  and a cowboy hat on its lens.
                </p>
                <p>Fixation: Stand -&gt; projector.</p>
                <p>
                  Concept Association: You see the Sun, and a massive stream of
                  gas and flame is erupting from it. The{' '}
                  <strong>projector</strong> is burning inside this flame.
                </p>
                <h5>
                  2.3.5. PARSEC is a unit of length used in astronomy; equal to
                  3.2616 light years.
                </h5>
                <p>Support Image: &quot;Power jack&quot; (2.3.5)</p>
                <p>
                  Term Image: &quot;Parsec&quot; -&gt; SECond clock hand on a PARcel.
                </p>
                <p>Fixation: A parcel stuffed into the power jack.</p>
                <p>
                  Concept Association: A small parcel with a second hand on it
                  is at the end of a long ruler. To remember the number 3.2616,
                  attach images to the &quot;Hand&quot;:{' '}
                  <strong>Bull (3), TaPe (26), and NiPpers (16)</strong>.
                </p>
                <h5>
                  2.4.1. THE KUIPER BELT is the area of the solar system
                  extending from the orbit of Neptune where larger masses of icy
                  bodies are capable of becoming comets.
                </h5>
                <p>Support Image: &quot;Lampshade&quot; (2.4.1)</p>
                <p>
                  Term Image: &quot;Kuiper Belt&quot; -&gt; KUI (letter Q) + PERfume +
                  belt. A belt with a buckle shaped like a &quot;Q&quot; and a perfume
                  bottle in its hole.
                </p>
                <p>Fixation: Lampshade -&gt; belt.</p>
                <p>
                  Concept Association: Imagine the solar system. Behind the 8th
                  planet, Neptune (represented by a Trident), there&apos;s a ring
                  of large ice cubes. Each ice cube has a belt on it. These
                  cubes are breaking off and becoming comets.
                </p>
                <h5>
                  2.4.2. QUASAR is an outstandingly powerful shining remote
                  galaxy that looks like a star.
                </h5>
                <p>Support Image: &quot;Light bulb&quot; (2.4.2)</p>
                <p>Term Image: &quot;Quasar&quot; -&gt; QUArtz SARcophagus.</p>
                <p>Fixation: A sarcophagus on the light bulb.</p>
                <p>
                  Concept Association: An open quartz sarcophagus. Inside, you
                  see a swirling galaxy, and from deep within it, a very bright
                  point is shining like a star.
                </p>
                <h5>
                  2.4.3. DWARF STAR is an old compressed star that has run out of
                  fuel in its central area and is gradually dying.
                </h5>
                <p>Support Image: &quot;Electric unit&quot; (2.4.3)</p>
                <p>Term Image: A dwarf standing on a star.</p>
                <p>
                  Fixation: Place the dwarf inside the lamp&apos;s electric unit.
                </p>
                <p>
                  Concept Association: A dwarf is holding an old, exploded ball.
                  This represents the old, dying star. The other details (no
                  fuel) are context that you&apos;ll remember easily once the main
                  image is fixed.
                </p>
                <h5>
                  2.4.4. ACCRETION DISC is a disc formed from the substance
                  accumulated around a rotating star.
                </h5>
                <p>Support Image: &quot;Lamp stand&quot; (2.4.4)</p>
                <p>
                  Term Image: &quot;Accretion Disc&quot; -&gt; ACCumulator + secRETION
                  + Disc.
                </p>
                <p>Fixation: Lamp stand -&gt; accumulator (car battery).</p>
                <p>
                  Concept Association: Imagine Saturn, but its rings are made up
                  of many tiny accumulators.
                </p>
                <h5>
                  2.4.5. LIGHT YEAR is the distance that a ray of light covers
                  in one year and is equal 9,460 billion kilometres.
                </h5>
                <p>Support Image: &quot;Foundation&quot; (2.4.5)</p>
                <p>
                  Term Image: A calendar page (year) with a built-in flashlight.
                </p>
                <p>Fixation: A calendar lying on the foundation.</p>
                <p>
                  Concept Association: To remember the number 9460, attach these
                  images to the calendar: CaViar (94) and PuMa (60).
                </p>
                <h4>Your Mission for This Lesson</h4>
                <ul>
                  <li>
                    Achieve flawless recall of all the associations you created
                    in this lesson. Practice recreating the full information
                    from the images you&apos;ve stored. Remember, you don&apos;t need to
                    be word-perfect with the definitions; the goal is to explain
                    the core concept accurately.
                  </li>
                  <li>
                    Practice your three repetition techniques with all the data
                    you&apos;ve learned so far (from 1.1.1 to 2.4.5).
                  </li>
                  <li>
                    Keep up with your number drills. Let&apos;s increase the amount
                    to 70 numbers.
                  </li>
                </ul>
                <p>
                  This is advanced stuff, and you&apos;re handling it brilliantly.
                  Keep practicing, and you&apos;ll be amazed at what your brain can
                  do.
                </p>
              </section>
              <hr />
              <section id="lesson-18" className="scroll-mt-24">
                <h2>Lesson 18</h2>
                <h3>Mastering Complicated Signs and Foreign Words</h3>
                <p>
                  Get ready for a really exciting lesson! We&apos;re going to tackle
                  two of the most requested memory skills: learning complex
                  symbols like characters from another alphabet, and a powerful
                  system for memorizing foreign words.
                </p>
                <h4>Complicated Signs 🉐</h4>
                <p>
                  Let&apos;s learn the technique for memorizing signs using a few
                  symbols from the Japanese <strong>&quot;Hiragana&quot;</strong> alphabet
                  as an example.
                </p>
                <p>
                  To be efficient with our support images, we&apos;ll memorize
                  several signs on a single image. We&apos;ll put four signs on our
                  &quot;Flower leaf&quot; image and four more on the &quot;Flower stem&quot;
                  image. It&apos;s important to learn these eight signs really
                  well, as we&apos;ll use them later in this lesson to memorize
                  Japanese words.
                </p>
                <h5>
                  2.5.1. Hiragana Signs: く (ku), ひ (hi), う (u), い (i)
                </h5>
                <p>
                  Support image: <strong>&quot;Flower leaf&quot; (2.5.1)</strong>
                </p>
                <p>Step 1: Memorize the Pronunciation.</p>
                <p>
                  First, we need to create a chain of images that represent the
                  sounds of the signs.
                </p>
                <ul>
                  <li>KU -&gt; KUkri (a curved knife)</li>
                  <li>HI -&gt; HIve</li>
                  <li>U -&gt; Ufo</li>
                  <li>I -&gt; Ivy</li>
                </ul>
                <p>
                  Now, fix this chain to your support image:
                  <strong>Flower leaf -&gt; KUkri -&gt; HIve -&gt; Ufo -&gt; Ivy</strong>
                  . Run through that chain a few times to lock it in.
                </p>
                <p>Step 2: Connect the Sound to the Sign.</p>
                <p>
                  Now we connect our sound-image to a three-dimensional image of
                  the sign itself.
                </p>
                <p>
                  く (KU): Imagine your kukri knife. Now, picture attaching a
                  short, bent piece of wire that looks exactly like the
                  character く to it. See them connected.
                </p>
                <p>
                  ひ (HI): The sign ひ looks a bit like a horseshoe. Imagine
                  connecting your <strong>hive</strong> to a big, metal
                  horseshoe.
                </p>
                <p>
                  う (U): Imagine your UFO. Now picture sewing through it with
                  bright red thread, making a stitch pattern that looks just
                  like the character う.
                </p>
                <p>
                  い (I): Imagine the two parts of the sign い made of thick
                  wire. Now, imagine your <strong>ivy</strong> growing all over
                  and connecting these two wire parts.
                </p>
                <p>
                  Do a quick check. Start at the &quot;Flower leaf,&quot; recall your
                  chain of sound-images, and see if the sign-image appears with
                  each one.
                </p>
                <h5>
                  2.5.2. Hiragana Signs: せ (se), と (to), た (ta), み (mi)
                </h5>
                <p>
                  Support image: <strong>&quot;Flower stem&quot; (2.5.2)</strong>
                </p>
                <p>Step 1: Memorize the Pronunciation.</p>
                <ul>
                  <li>SE -&gt; SEal (the animal)</li>
                  <li>TO -&gt; TOad</li>
                  <li>TA -&gt; TAilpipe</li>
                  <li>MI -&gt; MIssile</li>
                </ul>
                <p>
                  Create the chain:
                  <strong>
                    Flower stem -&gt; SEal -&gt; TOad -&gt; TAilpipe -&gt; MIssile
                  </strong>
                  .
                </p>
                <p>Step 2: Connect the Sound to the Sign.</p>
                <p>
                  せ (SE): The character せ looks like a shelf. Imagine a 3D shelf
                  with your <strong>seal</strong> balancing on it.
                </p>
                <p>
                  と (TO): The sign と looks like a crane hook. Superimpose the
                  image of your <strong>toad</strong> with the image of a hook.
                </p>
                <p>
                  た (TA): Imagine the sign た made of wire. Now shove that wire
                  cross into a <strong>tailpipe</strong>.
                </p>
                <p>
                  み (MI): The writing of み looks a bit like the letter &quot;H&quot;.
                  Imagine a 3D letter &quot;H&quot; and connect your
                  <strong>missile</strong> to it.
                </p>
                <h4>How to Lock Signs into Long-Term Memory</h4>
                <p>
                  Creating the image connections is fast, but our goal is to
                  create a
                  <strong>
                    reflex connection between the sign and its sound
                  </strong>
                  , so you recognize it instantly, just like the letters of your
                  own alphabet. This takes a few days of specific mental
                  repetition.
                </p>
                <p>Here&apos;s how to practice:</p>
                <ol>
                  <li>
                    Recall the combined image (e.g., the seal on the shelf).
                  </li>
                  <li>
                    In your mind, let the auxiliary image (the seal) fade away,
                    leaving only the sign (the shelf). Mentally
                    <strong>
                      draw the sign while saying its name (&quot;se&quot;)
                    </strong>
                    .
                  </li>
                  <li>
                    Use the Alpha Codes section to practice recognizing the signs
                    in a random order until it&apos;s effortless.
                  </li>
                </ol>
                <h4>Memorizing Foreign Words 🗣️</h4>
                <p>
                  Different nations think using the same visual images; they
                  just name them with different words. The &quot;meaning&quot; or
                  &quot;concept&quot; of a word is the visual image it represents.
                </p>
                <p>
                  We&apos;ll now learn two techniques for connecting that
                  meaning-image to the new foreign sound.
                </p>
                <h5>Technique #1: Using Consonant Words</h5>
                <p>
                  This technique involves finding a familiar word (or
                  combination of words) that sounds like the new foreign word.
                </p>
                <h5>2.5.3. Japanese Words</h5>
                <ul>
                  <li>AKAI - red</li>
                  <li>HON - book</li>
                  <li>NIWA - garden</li>
                  <li>AKI - autumn</li>
                  <li>MIRU - look</li>
                  <li>OKURU - send</li>
                  <li>KUBI - neck</li>
                </ul>
                <p>
                  Support Image: <strong>&quot;Soil in a pot&quot; (2.5.3)</strong>
                </p>
                <p>Step 1: Memorize the Meanings in a Sequence.</p>
                <p>
                  First, let&apos;s create a chain of images for the meanings of the
                  words.
                </p>
                <ul>
                  <li>red -&gt; Red flag</li>
                  <li>book -&gt; Book</li>
                  <li>garden -&gt; Garden bench</li>
                  <li>autumn -&gt; Yellow maple leaf</li>
                  <li>look -&gt; Binoculars</li>
                  <li>send -&gt; Mailbox</li>
                  <li>neck -&gt; Neck</li>
                </ul>
                <p>
                  Connect them in a &quot;Link Method&quot; chain:
                  <strong>
                    Soil in a pot -&gt; red flag -&gt; book -&gt; garden bench -&gt;
                    yellow leaf -&gt; binoculars -&gt; mailbox -&gt; neck
                  </strong>
                  .
                </p>
                <p>Step 2: Connect the Pronunciation.</p>
                <p>
                  Now, we attach a sound-alike image to each meaning-image. The
                  meaning-image is the base.
                </p>
                <ul>
                  <li>
                    Akai -&gt; &quot;Akai&quot; tape recorder. Connect:
                    <strong>Red flag + Akai tape recorder</strong>.
                  </li>
                  <li>
                    Hon -&gt; &quot;Honda&quot; car. Connect: <strong>Book + Honda car</strong>
                    .
                  </li>
                  <li>
                    Niwa -&gt; &quot;Biwa&quot; instrument. Connect:
                    <strong>Garden bench + Biwa</strong>.
                  </li>
                  <li>
                    Aki -&gt; &quot;KHaki&quot; uniform. Connect:
                    <strong>Autumn leaf + Khaki uniform</strong>.
                  </li>
                  <li>
                    Miru -&gt; &quot;Mirror&quot;. Connect:{' '}
                    <strong>Binoculars + Mirror</strong>.
                  </li>
                  <li>
                    Okuru -&gt; hOOKUp + RUg (a rug covered in wires). Connect:
                    <strong>Mailbox + Rug with wires</strong>.
                  </li>
                  <li>
                    Kubi -&gt; &quot;Cube&quot;. Connect: <strong>Neck + Cube</strong>.
                  </li>
                </ul>
                <h5>Technique #2: Using Phonetic Alpha Codes</h5>
                <p>
                  This is a more advanced technique for perfectly capturing the
                  pronunciation of a word using the Hiragana signs we just
                  learned.
                </p>
                <p>
                  The meaning-image is still our association base. But now, the
                  <strong>
                    elements we attach are the phonetic alpha codes
                  </strong>
                  (the images we created for the Hiragana signs, like &quot;kukri&quot;
                  for KU).
                </p>
                <h5>2.5.4. More Japanese Words</h5>
                <ul>
                  <li>HITO (ひと) - person</li>
                  <li>UTAU (うたう) - sing</li>
                  <li>ITAI (いたい) - hurts</li>
                  <li>SEITO (せいと) - pupil</li>
                  <li>IKU (いく) - walk</li>
                  <li>MISE (みせ) - shop</li>
                </ul>
                <p>
                  Support Image: <strong>&quot;Pot&quot; (2.5.4)</strong>
                </p>
                <p>Step 1: Memorize the Meanings.</p>
                <ul>
                  <li>person -&gt; a person</li>
                  <li>sing -&gt; a microphone</li>
                  <li>hurts -&gt; a bandage</li>
                  <li>pupil -&gt; a blackboard</li>
                  <li>walk -&gt; a footprint</li>
                  <li>shop -&gt; a shop</li>
                </ul>
                <p>
                  Create a &quot;Link Method&quot; chain:
                  <strong>
                    Pot -&gt; person -&gt; microphone -&gt; bandage -&gt; blackboard
                    -&gt; footprint -&gt; shop
                  </strong>
                  .
                </p>
                <p>Step 2: Connect the Phonetic Codes.</p>
                <p>
                  Now, attach the phonetic images to each meaning-image base.
                </p>
                <ul>
                  <li>
                    HITO (HI + TO): On the person, place a hive (HI) on their
                    head and a toad (TO) at their feet.
                  </li>
                  <li>
                    UTAU (U + TA + U): On the microphone, select three parts and
                    connect a UFO (U), a tailpipe (TA), and another UFO (U).
                  </li>
                  <li>
                    ITAI (I + TA + I): On the bandage, connect ivy (I), a
                    tailpipe (TA), and more ivy (I).
                  </li>
                  <li>
                    SEITO (SE + I + TO): On the blackboard, connect a seal (SE),
                    ivy (I), and a toad (TO).
                  </li>
                  <li>
                    IKU (I + KU): On the footprint, connect ivy (I) and a kukri
                    (KU).
                  </li>
                  <li>
                    MISE (MI + SE): On the shop, place a missile (MI) on the
                    roof and a seal (SE) in the door.
                  </li>
                </ul>
                <p>
                  If you&apos;ve learned the phonetic codes well, you can now not
                  only recall the pronunciation but also write the word in
                  Hiragana!
                </p>
                <h4>Your Mission: Make Words Stick</h4>
                <p>
                  Memorizing a foreign word is a two-stage process. First, you
                  &quot;capture&quot; the word&apos;s meaning and pronunciation using these
                  image techniques. Second, you perform specific repetition
                  exercises from memory to form a true
                  <strong>reflex connection</strong>.
                </p>
                <p>
                  The goal is for the meaning-image to automatically trigger the
                  foreign word, and for the foreign word to automatically
                  trigger the meaning-image, without having to translate in your
                  head.
                </p>
                <p>
                  Practice your drills. Go over the information from 1.1.1 to
                  2.5.4, using all three repetition techniques.
                </p>
                <p>
                  Keep up with your number memorization practice. Aim for 80
                  two-digit numbers this time.
                </p>
                <p>
                  Incredible progress today. You&apos;re building skills that will
                  last a lifetime!
                </p>
              </section>
              <hr />
              <section id="lesson-19" className="scroll-mt-24">
                <h2>Lesson 19</h2>
                <h3>Constants, Codes, and Formulas</h3>
                <p>
                  Hello and welcome back! It&apos;s time to apply your skills to some
                  more technical information. We&apos;ll be tackling scientific
                  constants, codes and passwords, and even mathematical formulas.
                </p>
                <p>
                  First, let&apos;s bring our next set of support images to the front
                  of our minds.
                </p>
                <p>Quick Visualization Practice:</p>
                <ul>
                  <li>
                    3.1 - Clothes washer: Screen, Buttons, Coin hole, Lid,
                    Inside container.
                  </li>
                  <li>3.2 - Cell phone: Antenna, Speaker.</li>
                </ul>
                <p>
                  This sequence is connected to the third part of our main
                  &quot;Door&quot; image: the <strong>handle</strong>.
                </p>
                <h4>Memorizing Constant Values 🧪</h4>
                <p>
                  When you look at a list of scientific constants, you&apos;ll often
                  see repeated elements. To make memorizing easier, we can use
                  the
                  <strong>Finding Regularity Technique</strong>.
                </p>
                <p>
                  This just means we identify the parts that are always the same
                  and don&apos;t bother memorizing them. In many constants, you&apos;ll
                  see =, . (decimal point), x, and 10. We can ignore these and
                  just add them back in when we recall the information.
                </p>
                <h5>
                  3.1.1. Elementary charge:
                  e = 1.60 x 10⁻¹⁹ C (coulomb)
                </h5>
                <p>
                  Support image: <strong>&quot;Screen&quot; (3.1.1)</strong>
                </p>
                <p>
                  After removing the repeated elements, the information we need
                  to memorize is:
                  <strong>e --- 160 --- &quot;-&quot; --- 19 --- C</strong>.
                </p>
                <p>
                  Base: &quot;Elementary charge (e)&quot;. Let&apos;s represent this with
                  a <strong>pack of dynamite</strong>.
                </p>
                <p>Images for the elements:</p>
                <ul>
                  <li>160 - uNcooked oPiuM</li>
                  <li>minus sign (-) - knitting needle</li>
                  <li>19 - NeCktie</li>
                  <li>C (Coulomb) - statue of Columbus</li>
                </ul>
                <p>
                  To memorize the symbol &quot;e,&quot; we&apos;ll use the Mental Drawing
                  Technique. Simply picture your base image (the pack of
                  dynamite) and mentally draw the letter &quot;e&quot; on it, as if you
                  were writing on a chalkboard.
                </p>
                <p>
                  Now, select four parts of the dynamite pack and connect the
                  other elements:
                </p>
                <ul>
                  <li>Part 1 -&gt; uNcooked oPiuM (160)</li>
                  <li>Part 2 -&gt; knitting needle (-)</li>
                  <li>Part 3 -&gt; NeCktie (19)</li>
                  <li>Part 4 -&gt; Columbus statue (C)</li>
                </ul>
                <p>
                  Finally, fix the base to the support image:
                  <strong>a pack of dynamite on the screen</strong>.
                </p>
                <h5>3.1.2. Mass of an electron: m(e) = 9.11 x 10⁻³¹ kg</h5>
                <p>
                  Support image: <strong>&quot;Buttons&quot; (3.1.2)</strong>
                </p>
                <p>
                  The core info is:
                  <strong>m(e) --- 911 --- &quot;-&quot; --- 31 --- kg.</strong>
                </p>
                <p>
                  Base: &quot;Mass of electron.&quot; Let&apos;s picture a
                  <strong>cannon-ball on a set of scales</strong>.
                </p>
                <p>Images for the elements:</p>
                <ul>
                  <li>911 - CaNNon</li>
                  <li>minus sign (-) - knitting needle (always the same!)</li>
                  <li>31 - BaNdana</li>
                  <li>kg - a small weight</li>
                </ul>
                <p>
                  Mentally draw &quot;m(e)&quot; on the cannon-ball. Then connect the
                  four elements to four parts of the base image.
                </p>
                <p>
                  Fix it:
                  <strong>Buttons -&gt; cannon-ball on the scales</strong>.
                </p>
                <h5>3.1.3. Gas mole constant value R = 8.31 J/K x mol</h5>
                <p>
                  Support image: <strong>&quot;Coin slot&quot; (3.1.3)</strong>
                </p>
                <p>
                  The core info is:
                  <strong>R --- 831 --- J --- / --- K --- mol.</strong>
                </p>
                <p>
                  Base: &quot;Gas mole constant value.&quot; Let&apos;s use a
                  <strong>Gas stove with a mould growing on it</strong>.
                </p>
                <p>Images for the elements:</p>
                <ul>
                  <li>831 - GaBioN</li>
                  <li>J (Joule) - JOUrnal + LEech</li>
                  <li>division sign (/) - a button with two holes (looks like :)</li>
                  <li>K (Kelvin) - electric thermometer</li>
                  <li>mol - a mole (the animal)</li>
                </ul>
                <p>
                  To avoid mixing up temperature scales, let&apos;s set some standard
                  image codes:
                </p>
                <ul>
                  <li>K (Kelvin) -&gt; electric thermometer</li>
                  <li>F (Fahrenheit) -&gt; window thermometer</li>
                  <li>C (Celsius) -&gt; simple mercury thermometer</li>
                </ul>
                <p>
                  Mentally draw &quot;R&quot; on the side of the gas stove, then
                  connect the five elements to its parts (top, plates,
                  regulators, oven door handle, oven door).
                </p>
                <p>
                  Fix it:
                  <strong>Coin slot -&gt; gas stove</strong>.
                </p>
                <h4>Codes and Passwords 🔐</h4>
                <p>
                  There are two main ways to handle passwords.
                </p>
                <h5>Technique 1: Create Your Own Memorable Password.</h5>
                <p>
                  Let&apos;s say you need a password for your email. Instead of a
                  random string of numbers, you can use a memorable phrase and
                  convert it into numbers using the NeuroFlow System&apos;s
                  letter-to-number code.
                </p>
                <h5>3.1.4. Password from a phrase.</h5>
                <p>
                  Support Image:
                  <strong>&quot;Washer lid&quot; (3.1.4)</strong>
                </p>
                <p>
                  Take this phrase: &quot;
                  <strong>
                    MaKe LoVe To Me SLOWLy; KiSS Me By THE NECK SLOWLy...
                  </strong>
                  &quot;
                </p>
                <p>
                  The consonant letters in this phrase correspond to numbers.
                  With a little practice, you can type in a long, secure
                  password just by reciting the phrase to yourself.
                </p>
                <p>
                  To fix this idea to our support image, we can represent the
                  phrase with a single evocative image. &quot;Kiss&quot; is a key
                  theme, so let&apos;s use a
                  <strong>lipstick kiss mark</strong>.
                </p>
                <p>
                  Fix it:
                  <strong>Washer lid -&gt; lipstick kiss mark</strong>.
                </p>
                <h5>Technique 2: Memorize a Pre-existing Password.</h5>
                <p>This is just like memorizing a phone number.</p>
                <h5>3.1.5. Safe code 555503005</h5>
                <p>
                  Support image:
                  <strong>&quot;Inside container&quot; (3.1.5)</strong>
                </p>
                <p>
                  Let&apos;s break the number into three-digit chunks for fewer
                  images:
                  <strong>555 - 503 - 005</strong>.
                </p>
                <p>Base: A Safe.</p>
                <p>Numbers:</p>
                <ul>
                  <li>555 - ReFRigerator</li>
                  <li>503 - aRMBand</li>
                  <li>005 - Mini Mercedes</li>
                </ul>
                <p>Parts of the Safe: top, door, lock.</p>
                <p>Connect them:</p>
                <ul>
                  <li>Safe top -&gt; refrigerator</li>
                  <li>Safe door -&gt; armband</li>
                  <li>Safe lock -&gt; mini Mercedes</li>
                </ul>
                <p>
                  Fix it:
                  <strong>Inside container -&gt; safe</strong>.
                </p>
                <h4>Memorizing Formulas 📐</h4>
                <p>
                  There are two great ways to memorize formulas. The first uses
                  our standard method of turning every element into an image. It
                  works for simple formulas but can get a bit cumbersome. The
                  second method, visualizing the formula on a drawing, is
                  incredibly simple and powerful for even complex formulas.
                </p>
                <h5>
                  3.2.1. Formula for the area of an isosceles triangle: S = a/2 *
                  √(b² - a²/4)
                </h5>
                <p>
                  Support image:
                  <strong>&quot;Antenna&quot; (3.2.1)</strong>
                </p>
                <p>Let&apos;s use the first method here.</p>
                <p>
                  Imagine an isosceles triangle. Let&apos;s represent it with a
                  <strong>Christmas tree</strong>.
                </p>
                <ul>
                  <li>Side &apos;b&apos; -&gt; garland (two strands on the tree)</li>
                  <li>
                    Side &apos;a&apos; (the base) -&gt; the foundation, like a chair the
                    tree is standing on.
                  </li>
                  <li>
                    Squared (²) -&gt; two of the item (e.g., b² is a double
                    garland, a² is two chairs).
                  </li>
                  <li>Root symbol (√) -&gt; carrot</li>
                  <li>Minus (-) -&gt; knitting needle</li>
                  <li>Division (/) -&gt; button</li>
                </ul>
                <p>
                  Now, we build the association by connecting the formula
                  elements to the parts of our Christmas tree and chair.
                </p>
                <p>On the Christmas tree:</p>
                <ul>
                  <li>Tree top -&gt; half of the chair (a/2)</li>
                  <li>Tree middle -&gt; carrot (√)</li>
                  <li>Tree foundation -&gt; double garland (b²)</li>
                </ul>
                <p>On the chair:</p>
                <ul>
                  <li>Chair corner -&gt; knitting needle (-)</li>
                  <li>Seat -&gt; double chair (a²)</li>
                  <li>Upper leg -&gt; button (/)</li>
                  <li>Lower leg -&gt; Whale (4)</li>
                </ul>
                <p>
                  Fix it:
                  <strong>Antenna -&gt; Christmas tree on a chair</strong>.
                </p>
                <h5>3.2.2. Area formulas for a random triangle</h5>
                <p>
                  Support image:
                  <strong>&quot;Speaker&quot; (3.2.2)</strong>
                </p>
                <p>
                  For these more complex formulas, the visualization method is
                  much better.
                </p>
                <p>S = 1/2 * ah</p>
                <p>S = 1/2 * ab sin C</p>
                <p>S = (a² sin B sin C) / (2 sin A)</p>
                <p>S = (h² sin A) / (2 sin B sin C)</p>
                <p>S = √[p(p-a)(p-b)(p-c)] where p = (a+b+c)/2</p>
                <p>
                  First, find the regularity. In a standard triangle drawing,
                  angles (A, B, C) are named clockwise from the top, and the
                  side opposite an angle gets the same letter (side &apos;a&apos; is
                  opposite angle &apos;A&apos;).
                </p>
                <p>
                  Now, instead of memorizing the formulas, we just visually
                  highlight the parts on a drawing of the triangle. The rule is
                  simple:
                  <strong>
                    all connected/highlighted elements are multiplied, and those
                    not connected are divided
                  </strong>
                  .
                </p>
                <p>
                  [Image showing a triangle with different parts highlighted in
                  red to represent different area formulas]
                </p>
                <p>
                  These red visual cues don&apos;t need to be memorized separately.
                  They will pop into your mind as soon as you recall the
                  triangle diagram itself.
                </p>
                <p>
                  To remember the whole concept, just represent the triangle
                  diagram with a simple image, like a
                  <strong>hill</strong>.
                </p>
                <p>
                  Fix it:
                  <strong>Speaker -&gt; hill</strong>.
                </p>
                <p>
                  The simpler formulas, like the one for the half-perimeter (p),
                  don&apos;t even need to be memorized intentionally. As you mentally
                  review the main visual, they will get locked in automatically.
                  This technique is incredibly powerful because it helps you
                  <strong>
                    understand the formula visually, not just memorize it
                  </strong>
                  , making it much easier to use when solving problems.
                </p>
                <h4>Your Mission</h4>
                <p>
                  You are doing an incredible job with some very dense
                  information. Take some time to review everything you&apos;ve
                  learned so far. Practice navigating your support image system
                  and decoding the information stored there. Your goal is to
                  make this process smooth, fast, and automatic. Keep up the
                  great work!
                </p>
              </section>
              <hr />
              <section id="lesson-20" className="scroll-mt-24">
                <h2>Lesson 20</h2>
                <h3>Questions &amp; Answers and Timetables</h3>
                <p>
                  Welcome back! You&apos;re making fantastic progress. In this
                  lesson, we&apos;ll focus on memorizing question-and-answer
                  pairs—perfect for studying—and another practical application:
                  train timetables.
                </p>
                <p>First, let&apos;s refresh the support images we&apos;ll be using.</p>
                <p>Quick Visualization Practice:</p>
                <ul>
                  <li>
                    3.2 - Cell phone (continued): Screen, Keyboard, Cable slot.
                  </li>
                  <li>
                    3.3 - Bolt and nut: Slot for screwdriver, Bolt-head, Thread,
                    Nut, Bolt-end.
                  </li>
                  <li>
                    3.4 - Air conditioner: AC Top, AC Buttons, AC Plastic
                    protectors.
                  </li>
                </ul>
                <p>
                  Quick Mission: Before we dive in, take a moment to mentally
                  review the information you&apos;ve stored from 1.1.1 to 3.2.2. If
                  any connections feel weak, rebuild them now. A strong
                  foundation is key!
                </p>
                <h4>Memorizing Questions and Answers ❓</h4>
                <p>
                  This is a powerful technique for studying and test preparation.
                  To memorize a Q&amp;A pair, you need to fix three things in your
                  mind:
                </p>
                <ol>
                  <li>The Question (as an image)</li>
                  <li>The Answer (as an image)</li>
                  <li>The Connection between them</li>
                </ol>
                <p>
                  For this type of information, the
                  <strong>
                    support image itself will act as our association base
                  </strong>
                  . This is why it&apos;s so important to have your support images
                  well-memorized and readily available.
                </p>
                <h5>
                  3.2.3. Question: What is the name of a long nerve cell branch?
                  Answer: Axon.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Screen&quot; (3.2.3)</strong>
                </p>
                <p>
                  Visualize the Question: Our support image is the &quot;Screen.&quot;
                  Let&apos;s fix the question directly to it. Imagine a cell phone
                  screen that is full of nerve cells, with long branches
                  hanging down out of it. This picture perfectly represents the
                  question.
                </p>
                <p>
                  Visualize the Answer: Transform &quot;Axon&quot; into an image. It
                  sounds like SAXON. Let&apos;s use a Saxon warrior&apos;s wood shield.
                </p>
                <p>
                  Connect Them: Now, create a direct connection between the
                  question-image and the answer-image. Imagine those long nerve
                  cell branches hanging from the screen are
                  <strong>connected to the Saxon shield</strong>.
                </p>
                <p>
                  Because our support image is the base, we don&apos;t need a
                  separate fixation step. The whole association is built right
                  there.
                </p>
                <h5>
                  3.2.4. Question: What is the membrane potential of a nerve
                  cell? Answer: 70 millivolts.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Keyboard&quot; (3.2.4)</strong>
                </p>
                <p>
                  Visualize the Question: First, understand the question.
                  &quot;Membrane potential&quot; is about voltage on a nerve cell.
                  Let&apos;s picture a nerve cell branch as a chain of sausages. To
                  measure voltage, you&apos;d use a voltmeter. So, our
                  question-image is a voltmeter testing a chain of sausages. Now,
                  fix this to the support image: the
                  <strong>
                    sausage chain is lying on the cell phone keyboard
                  </strong>
                  .
                </p>
                <p>
                  Visualize the Answer: The answer is &quot;70 millivolts.&quot; The
                  alpha code for 70 is DoMino. We don&apos;t need to encode
                  &quot;millivolts.&quot;
                </p>
                <p>
                  Connect Them: Attach the answer-image directly to a part of
                  the question-image. Let&apos;s replace the needle on the voltmeter
                  with a
                  <strong>domino</strong>. Now, when you see the voltmeter, you&apos;ll
                  instantly see the &quot;70&quot; on it.
                </p>
                <p>
                  Notice how compactly information is stored in images! What
                  takes a long time to describe in words is seen instantly in
                  the mind.
                </p>
                <h5>
                  3.2.5. Question: What is a nerve cell axon branching
                  phenomenon? Answer: Divergence.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Cable slot&quot; (3.2.5)</strong>
                </p>
                <p>
                  Visualize the Question: &quot;Branching phenomenon&quot; can be
                  represented by a yard rake. Imagine axons (long nerve cell
                  branches) hanging from the tines of the rake. Fix it: a
                  <strong>rake is stuck in the cable slot</strong>.
                </p>
                <p>
                  Visualize the Answer: &quot;Divergence&quot; -&gt; DIVER + allegiance.
                  Imagine an
                  <strong>allegiance of two divers</strong>.
                </p>
                <p>
                  Connect Them: The two divers are climbing on the nerve cell
                  branches hanging from the rake.
                </p>
                <h5>
                  3.3.1. Question: What types of nerve cells are in the eye
                  retina? Answer: Amacrine, bipolar, ganglion, horizontal,
                  conus, and bacillus.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Slot for a screwdriver&quot; (3.3.1)</strong>
                </p>
                <p>
                  Visualize the Question: Imagine a magnified eye. See a net
                  inside it, representing the retina. Fix it: the
                  <strong>eye is in the slot of the screw</strong>.
                </p>
                <p>
                  Visualize the Answers: Transform each cell name into an image.
                </p>
                <ul>
                  <li>Amacrine: AMA (llama) + CRINE (CRY) -&gt; a crying llama</li>
                  <li>
                    Bipolar: BIb + POLAR bear -&gt; a bib with a polar bear on it
                  </li>
                  <li>Ganglion: a gang of lions</li>
                  <li>Horizontal: the horizon line</li>
                  <li>Conus: a COCONut</li>
                  <li>
                    Bacillus: BACI (abaci) + LLUS (phallus) -&gt; abaci made of
                    phalluses
                  </li>
                </ul>
                <p>
                  Connect Them: Attach these answer-images to different parts
                  of our question-image (the eye).
                </p>
                <ul>
                  <li>Eyelashes -&gt; crying llama</li>
                  <li>White of the eye -&gt; bib</li>
                  <li>Pupil -&gt; gang of lions</li>
                  <li>Area around pupil -&gt; horizon line</li>
                  <li>Lower eyelid -&gt; coconut (with the abaci inside it)</li>
                </ul>
                <h5>
                  3.3.2. Question: What is the atomic mass, the number, and the
                  atom scheme of Al (Aluminium)? Answer: Number 13, mass 27,
                  scheme +13-2-8-3.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Bolt-head&quot; (3.3.2)</strong>
                </p>
                <p>
                  Base Image: A piece of Aluminium wire. Fix it: the
                  <strong>wire is on the bolt-head</strong>.
                </p>
                <p>
                  Attach Answers: Select three parts of the wire: beginning,
                  middle, and the reel it&apos;s on.
                </p>
                <ul>
                  <li>Wire beginning -&gt; NiBlick (13)</li>
                  <li>Wire middle -&gt; HeaD (27)</li>
                  <li>Reel -&gt; HaLiBut (283)</li>
                </ul>
                <p>
                  (The +13 is the same as the atomic number, so no need to
                  memorize it separately).
                </p>
                <h5>
                  3.3.3. Question: What is the ordinal number and the atomic
                  mass of silver (Ag)? Answer: 47 and 107.868.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Thread&quot; (3.3.3)</strong>
                </p>
                <p>
                  Combined Question/Answer: Let&apos;s combine the first part.
                  Imagine a VaSe (47) on the screw thread. On the vase is a
                  <strong>silver bracelet (Ag)</strong>.
                </p>
                <p>Attach Rest of Answer: Select two parts of the bracelet.</p>
                <ul>
                  <li>Bracelet -&gt; NeMeSis (107)</li>
                  <li>Lock -&gt; aQuaPLane (868)</li>
                </ul>
                <h5>
                  3.3.5. Famous People&apos;s Lifespans: Chaplin (1889-1977), Galileo
                  (1564-1642), Newton (1643-1727)
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Bolt-end&quot; (3.3.5)</strong>
                </p>
                <p>
                  To save on support images, we can memorize this as one
                  information block. We&apos;ll use the
                  <strong>&quot;Link Method&quot; technique</strong> to connect the
                  images representing each person&apos;s last name.
                </p>
                <p>Create the Base Chain:</p>
                <ul>
                  <li>Chaplin -&gt; a bowler hat</li>
                  <li>Galileo -&gt; a telescope</li>
                  <li>Newton -&gt; an apple</li>
                </ul>
                <p>Chain: Bolt-end -&gt; bowler hat -&gt; telescope -&gt; apple.</p>
                <p>Attach the Dates:</p>
                <p>
                  On the
                  <strong>bowler hat</strong>: top -&gt; eGG-Cup (889); bottom -&gt;
                  CaSSette (977).
                </p>
                <p>
                  On the
                  <strong>telescope</strong>: lens -&gt; RoPeWay (564); eye-glass -&gt;
                  Pink KiTe (642).
                </p>
                <p>
                  On the
                  <strong>apple</strong>: upper part -&gt; JaWBone (643); peel -&gt;
                  SHoeString (727).
                </p>
                <h4>Train Timetables 🚆</h4>
                <p>
                  You rarely need to memorize an entire timetable. Just focus
                  on the parts you use most often. And the great thing about
                  this system is that if the timetable changes, you can easily
                  erase and replace the number images in your mind.
                </p>
                <h5>3.4.1. Morning Train (7 am): 09, 21, 37, 54</h5>
                <h5>3.4.2. Evening Train (18:00 / 6 pm): 02, 15, 23, 45, 58</h5>
                <h5>3.4.3. Evening Train (19:00 / 7 pm): 05, 12, 31, 40, 49</h5>
                <p>
                  Since this data is all numbers (alpha codes), we need to
                  create artificial association bases to give it context.
                </p>
                <ul>
                  <li>Morning trains (to the city) -&gt; Trolleybus (city image)</li>
                  <li>
                    Evening trains (from the city) -&gt; Well and Fence (outskirts
                    images)
                  </li>
                </ul>
                <p>First, connect these bases to your support images:</p>
                <ul>
                  <li>AC Top (3.4.1) -&gt; trolleybus</li>
                  <li>AC Buttons (3.4.2) -&gt; well</li>
                  <li>AC Plastic protectors (3.4.3) -&gt; fence</li>
                </ul>
                <p>
                  Next, mark each base with the hour. This is similar to how we
                  memorized the school timetable.
                </p>
                <ul>
                  <li>Trolleybus -&gt; Deer (7) (a deer in the trolleybus)</li>
                  <li>Well -&gt; aNGel (18) (an angel sitting on the well)</li>
                  <li>Fence -&gt; NeCktie (19) (a necktie on the fence)</li>
                </ul>
                <p>
                  Now you just need to fix the images for the minutes onto the
                  parts of each base.
                </p>
                <p>On the Trolleybus (7 am):</p>
                <ul>
                  <li>
                    Roof -&gt; Cookie (<strong>09</strong>)
                  </li>
                  <li>
                    Driver&apos;s wheel -&gt; HaNd (<strong>21</strong>)
                  </li>
                  <li>
                    Front seat -&gt; BeD (<strong>37</strong>)
                  </li>
                  <li>
                    Inside -&gt; RaKe (<strong>54</strong>)
                  </li>
                </ul>
                <p>On the Well (6 pm):</p>
                <p>
                  Connect Hair (<strong>02</strong>), NaRcissus (15), Tablet (23),
                  WeRewolf (45), and FiLm (58) to five different parts.
                </p>
                <p>On the Fence (7 pm):</p>
                <p>
                  Connect aiRplane (<strong>05</strong>), aNTeater (12), BaNdana
                  (31), KiMono (40), and WiCket (49) to five different parts.
                </p>
                <h4>Your Mission for This Lesson</h4>
                <p>
                  Master the three repetition techniques. Your goal is to get to
                  the point where you can &quot;read&quot; information from your
                  mental images as smoothly as if you were reading a book. This
                  isn&apos;t just about memorizing; it&apos;s about learning to access
                  the information stored in your brain.
                </p>
                <p>
                  Continue your number drills. Let&apos;s push it to 90 numbers. The
                  goal here is to increase your attention stability, which is
                  crucial for using the NeuroFlow System effectively in the real
                  world.
                </p>
                <p>
                  You are building a truly remarkable skill. Keep up the fantastic effort!
                </p>
              </section>
              <hr />
              <section id="lesson-21" className="scroll-mt-24">
                <h2>Lesson 21</h2>
                <h3>International Codes and Fact-Based Info</h3>
                <p>
                  You&apos;ve built a solid foundation, and now we&apos;re going to put
                  it to the test with some data-rich challenges: international
                  phone codes and dense, fact-filled paragraphs.
                </p>
                <p>
                  Let&apos;s start by activating our next set of support images.
                </p>
                <p>Quick Visualization Practice:</p>
                <ul>
                  <li>
                    3.4 - Air conditioner (continued): AC Fan, AC Power switch.
                  </li>
                  <li>
                    3.5 - Coffee maker: Water box, Filter container&apos;s lid,
                    Filter, Glass coffee container, Container&apos;s handle.
                  </li>
                </ul>
                <p>Alright, let&apos;s dive in!</p>
                <h4>International Phone Codes ☎️</h4>
                <p>
                  We&apos;ll tackle this by creating a small information block for
                  each country and fixing it to a single support image. Each
                  block will contain associations for the country itself and its
                  major cities.
                </p>
                <h5>3.4.4. Australia (61): Canberra (62), Melbourne (3), Sydney (2)</h5>
                <p>
                  Support Image:
                  <strong>&quot;AC Fan&quot; (3.4.4)</strong>
                </p>
                <p>
                  First, let&apos;s create a mini-association for each piece of
                  information.
                </p>
                <ul>
                  <li>Australia (61): kangaroo in JeaNs (61).</li>
                  <li>Canberra (62): CAN of BERRY with a Pizza (62) in it.</li>
                  <li>
                    Melbourne (3): MELon-shaped bottle of BOURbon with a Bull
                    (3) on the label.
                  </li>
                  <li>Sydney (2): Kidney covered in Hair (2).</li>
                </ul>
                <p>
                  Now, we connect the bases of these associations using the
                  &quot;Link Method&quot; technique.
                </p>
                <p>
                  Fix the first base to the support image:
                  <strong>AC Fan -&gt; kangaroo</strong>.
                </p>
                <p>
                  Connect the rest of the bases:
                  <strong>
                    Kangaroo (zoom into its bag) -&gt; can -&gt; melon -&gt; kidney
                  </strong>
                  .
                </p>
                <p>
                  Now, walk through that chain in your mind to recall all the
                  codes.
                </p>
                <h5>
                  3.4.5. Belgium (32): Antwerp (3), Bruges (50), Brussels (2),
                  Gent (91), Liege (41).
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;AC Power switch&quot; (3.4.5)</strong>
                </p>
                <ul>
                  <li>Belgium (32): BELL with a BaTh (32) inside.</li>
                  <li>
                    Antwerp (3): ANT in a floWERPot with a Bull (3) inside the
                    pot.
                  </li>
                  <li>Bruges (50): bridge covered in FoaM (50).</li>
                  <li>Brussels (2): Bronze mUSSEL covered in Hair (2).</li>
                  <li>
                    Gent (91): an agent (man in black) holding a CaNdle (91).
                  </li>
                  <li>Liege (41): Ledge with a KaNgaroo (41) on it.</li>
                </ul>
                <p>Now, connect the bases:</p>
                <ul>
                  <li>AC Power switch -&gt; bell.</li>
                  <li>
                    Bell -&gt; ant -&gt; bridge -&gt; mussel -&gt; agent -&gt; ledge.
                  </li>
                </ul>
                <h4>Factographical Information 📊</h4>
                <p>
                  This is any short text extract that&apos;s packed with precise
                  data, like you&apos;d find in an encyclopedia. The goal is not to
                  memorize the text word-for-word. Instead, we encode only the
                  <strong>
                    precise information (names, numbers, dates) into images
                  </strong>
                  .
                </p>
                <p>
                  Your brain will then use this framework of facts to reconstruct
                  the text, often nearly perfectly, especially after a few
                  repetitions. The more precise data a text has, the easier it
                  is to memorize accurately!
                </p>
                <h5>
                  3.5.1. According to Polish statistics, an average Polish man
                  spends 91,250 minutes, or 63.4 days, shaving during 68 years
                  of his life. Dressing and undressing takes 523 days and he
                  spends 1,046 days and 16 hours by the table.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Water box&quot; (3.5.1)</strong>
                </p>
                <p>
                  This information has a branched structure. We can map it out
                  visually.
                </p>
                <p>Main Topic: Polish statistics</p>
                <p>Total Timeframe: 68 years</p>
                <p>Activity 1: Shaving</p>
                <ul>
                  <li>91,250 minutes</li>
                  <li>63.4 days</li>
                </ul>
                <p>Activity 2: Dressing</p>
                <ul>
                  <li>523 days</li>
                </ul>
                <p>Activity 3: Eating</p>
                <ul>
                  <li>1,046 days</li>
                  <li>16 hours</li>
                </ul>
                <p>Let&apos;s build this structure with images.</p>
                <p>
                  Main Base: &quot;Polish statistics&quot; -&gt; Pack of Polish sausage.
                  Fix this to the support image:
                  <strong>Water box -&gt; pack of sausage</strong>.
                </p>
                <p>
                  Create the Branches: Select four parts of the sausage pack to
                  represent the main branches.
                </p>
                <ul>
                  <li>Pack&apos;s corner -&gt; PaLm-tree (68 years)</li>
                  <li>Sausage beginning -&gt; razor (shaving)</li>
                  <li>Sausage link -&gt; T-shirt (dressing)</li>
                  <li>End of the pack -&gt; table (eating)</li>
                </ul>
                <p>
                  Add the Details: Now attach the specific data to these
                  branches.
                </p>
                <p>On the Razor:</p>
                <ul>
                  <li>
                    Blade -&gt; CaNdle (<strong>91</strong>)
                  </li>
                  <li>
                    Handle -&gt; HaRMonica (<strong>250</strong>)
                  </li>
                  <li>
                    Wire -&gt; PoBox (<strong>63</strong>)
                  </li>
                  <li>
                    Bag -&gt; Whale (<strong>4</strong>)
                  </li>
                </ul>
                <p>On the T-shirt:</p>
                <ul>
                  <li>
                    Connect RuTaBaga (<strong>523</strong>)
                  </li>
                </ul>
                <p>On the Table:</p>
                <ul>
                  <li>
                    Corner -&gt; aNiMal (<strong>10</strong>)
                  </li>
                  <li>
                    Middle -&gt; ViPer (<strong>46</strong>)
                  </li>
                  <li>
                    Leg -&gt; NiPpers (<strong>16</strong>)
                  </li>
                </ul>
                <p>
                  Memorizing this way is like taking visual notes. Your brain
                  automatically remembers the context (like &quot;minutes&quot; or
                  &quot;days&quot;), so you only need to focus on locking in the
                  precise data framework.
                </p>
                <h5>
                  3.5.2. In New York in 1977, statistics registered 24,712
                  bitten people. Dogs bit 22,076 times, cats 1,152 times, a
                  person bit another person 892 times, rats 542 times, bunnies
                  40 times, lions 3 times, an ant-eater 1 time. Statistics for
                  1984 are less complete: dogs bit 10,659 times and a person
                  bit another person 1,593 times.
                </h5>
                <p>
                  Support Image:
                  <strong>&quot;Filter container&apos;s lid&quot; (3.5.2)</strong>
                </p>
                <p>
                  This is a big one! We can store it all using one complex
                  association base.
                </p>
                <p>
                  Main Base: New York -&gt; Yellow cab. Fix it:
                  <strong>Yellow cab on the filter lid</strong>.
                </p>
                <p>
                  Attach the Data: Now, we&apos;ll place all the information on
                  different parts of the cab, working our way around it.
                </p>
                <ul>
                  <li>
                    Cab Roof (1977 total): See a DiSh (77), ToWel (24), and
                    SaNTa (712).
                  </li>
                  <li>
                    Hood (Dog bites &apos;77): A dog is standing on the hood. A
                    <strong>HaT (22)</strong> is in its nose, and a MiSPickel (076)
                    is in its eye.
                  </li>
                  <li>
                    Front Bumper (Cat bites &apos;77): A cat is on the bumper with
                    an oNioN (11) on its head and a FooT (52) on its tail.
                  </li>
                  <li>
                    Front Wheel (Human bites &apos;77): A person is under the wheel
                    holding a GouaCHe (892).
                  </li>
                  <li>
                    Window (Rat bites &apos;77): A rat is stuck in the window with
                    a RiVeT (542) in its teeth.
                  </li>
                  <li>
                    Driver&apos;s Wheel (Bunny bites &apos;77): A bunny in a KiMono
                    (40).
                  </li>
                  <li>
                    Back Seat (Lion/Anteater bites &apos;77): A lion with a Bull
                    (3) in its teeth. Behind it is an
                    <strong>anteater</strong> (1 time is ignored).
                  </li>
                  <li>
                    Rear Window (1984 stats): An OLiVe (84) is stuck to the
                    rear window.
                  </li>
                  <li>
                    Trunk (Dog bites &apos;84): Inside the trunk is a dog. See an
                    <strong>aNiMal (10)</strong> in the spare wheel and a
                    PaRaChute (659) on the fire extinguisher.
                  </li>
                  <li>
                    Back Bumper (Human bites &apos;84): A person is stuck here. See
                    a
                    <strong>NaRcissus (15)</strong> in the turn-light and a CaB
                    (93) on the license plate.
                  </li>
                </ul>
                <p>
                  Take your time and walk through this complex scene. It&apos;s a
                  fantastic example of how much information one single,
                  well-structured association can hold.
                </p>
                <h5>
                  3.5.3. In Australia during a snail championship, participant
                  number 806 finished a distance of 182 cm on a tartan road in
                  precisely 19 minutes.
                </h5>
                <p>
                  Support Image: &quot;Filter&quot; (3.5.3)
                </p>
                <p>Base: A snail.</p>
                <p>
                  Association: The snail has a kangaroo (Australia) in its
                  mouth. On its head is a Long MiXer (806). A piece of TARTan is
                  on its shell. It&apos;s crawling on an
                  <strong>iNGOT (182)</strong>, and there&apos;s a small NeCktie (19) on
                  its tail.
                </p>
                <p>Fixation: Filter -&gt; snail.</p>
                <h4>Weight Measures</h4>
                <h5>3.5.4. 1 lot = 12.80 g</h5>
                <p>
                  Support Image: &quot;Glass coffee container&quot; (3.5.4)
                </p>
                <p>Base: &quot;lot&quot; -&gt; lotion.</p>
                <p>
                  Fixation: A bottle of lotion is in the coffee container.
                </p>
                <p>
                  Association: On the top of the lotion bottle, place an
                  aNTeater (12). On the bottom, place GuM (80). Inside the
                  bottle, place a
                  <strong>Grammy award statue (our code for grams)</strong>.
                </p>
                <h5>3.5.5. 1 Gallon = 3.785411784 liters</h5>
                <p>
                  Support Image: &quot;Container&apos;s handle&quot; (3.5.5)
                </p>
                <p>Base: &quot;gallon&quot; -&gt; Big bottle of water.</p>
                <p>Fixation: Container&apos;s handle -&gt; bottled water.</p>
                <p>Association: Attach the numbers to parts of the bottle.</p>
                <ul>
                  <li>Top handle -&gt; Bull (3)</li>
                  <li>Lid -&gt; SoLaRium (785)</li>
                  <li>Water inside -&gt; aWNiNg (411)</li>
                  <li>Bottom of bottle -&gt; SaLVer (784)</li>
                </ul>
                <h4>Your Mission for This Lesson</h4>
                <ul>
                  <li>
                    Do a control check. Recall all the associations from this
                    lesson and fix any gaps.
                  </li>
                  <li>
                    Practice reading the information from your images. Your
                    goal is confident, smooth recall.
                  </li>
                  <li>
                    Keep reviewing everything from 1.1.1 to 3.5.5. Use all
                    three repetition techniques. The fast-view is great for
                    quick reviews, while full decoding helps lock in the
                    details.
                  </li>
                  <li>
                    Up your number game! Continue your drills, aiming for 100
                    numbers. This is about building the mental stamina to
                    create hundreds of connections in a single session.
                  </li>
                </ul>
                <p>
                  You&apos;re building an incredibly powerful and versatile mental
                  toolkit. The more you practice, the more natural it will
                  become.
                </p>
              </section>
              <hr />
              <section id="lesson-22" className="scroll-mt-24">
                <h2>Lesson 22</h2>
                <h3>Memorizing Tables</h3>
                <p>
                  Welcome back! Today we&apos;re going to conquer one of the most
                  common formats for organizing information: tables. This is a
                  skill that will be incredibly useful for everything from
                  studying to business.
                </p>
                <p>First, let&apos;s activate the support images for this lesson.</p>
                <p>Quick Visualization Practice:</p>
                <ul>
                  <li>
                    The &quot;Lock&quot; Sequence (from our Door): Slingshot, Stapler,
                    Paper punch, Pencil.
                  </li>
                  <li>
                    4.1 - Slingshot: Handle, Branches, Fixation of rubber band,
                    Rubber band, Leather piece.
                  </li>
                  <li>
                    4.2 - Stapler: Top plastic part, Parts connection area,
                    Staples, Staple pusher.
                  </li>
                  <li>
                    4.3 - Paper punch: Top metal part, Parts connection area,
                    Spring, Size line, Stand.
                  </li>
                  <li>
                    4.4 - Pencil: Eraser, Metallic ring, Body, Sharp part,
                    Slate pencil.
                  </li>
                </ul>
                <p>Great! Now let&apos;s get to it.</p>
                <h4>How to Approach Table Data</h4>
                <p>
                  You can think of a table as just a set of related information
                  messages. There are two main ways to memorize them:
                </p>
                <ol>
                  <li>
                    Line by Line: Treat each row of the table as a separate
                    piece of information and fix its association to a separate
                    support image. This is the method we&apos;ll focus on in this
                    course.
                  </li>
                  <li>
                    As a Block: Connect the associations for each row together
                    using the &quot;Link Method&quot; technique, and then fix only the
                    first association to a support image. This is more
                    efficient with support images.
                  </li>
                </ol>
                <p>
                  Let&apos;s practice the first method with a table of world
                  waterfalls.
                </p>
                <h4>Table 1: Waterfalls of the World</h4>
                <h5>4.1.1. Angel Falls | South America | 1054 m</h5>
                <p>
                  Support Image: &quot;Handle&quot; (of the slingshot) (4.1.1)
                </p>
                <p>Base: &quot;Angel&quot; -&gt; an angel image.</p>
                <p>Elements:</p>
                <ul>
                  <li>South America: beach chair (our alpha code)</li>
                  <li>
                    1054: We&apos;ll split this into 10 (aNiMal) and 54 (RaKe).
                  </li>
                </ul>
                <p>
                  Association: Select three parts of the angel: head, wings,
                  and foot.
                </p>
                <ul>
                  <li>Head -&gt; beach chair</li>
                  <li>Wing -&gt; animal</li>
                  <li>Foot -&gt; rake</li>
                </ul>
                <p>Fixation: Handle -&gt; angel.</p>
                <h5>4.1.2. Tugela | Africa | 933 m</h5>
                <p>
                  Support Image: &quot;Branches&quot; (4.1.2)
                </p>
                <p>Base: &quot;Tugela&quot; -&gt; Tuner + GEL. A tuner covered in gel.</p>
                <p>Elements:</p>
                <ul>
                  <li>Africa: Egyptian pyramid</li>
                  <li>933: CoBBlestone</li>
                </ul>
                <p>
                  Association: On the tuner&apos;s cover, place the pyramid. On its
                  <strong>front part</strong>, place the cobblestone.
                </p>
                <p>Fixation: Branches -&gt; tuner.</p>
                <h5>4.1.3. Yosemite | North America | 727.5 m</h5>
                <p>
                  Support Image: &quot;Rubber band fixation place&quot; (4.1.3)
                </p>
                <p>
                  Base: &quot;Yosemite&quot; -&gt; YOgurt + SEMi-trailer. A semi-trailer
                  inside a yogurt can.
                </p>
                <p>Elements:</p>
                <ul>
                  <li>North America: White House</li>
                  <li>727: SHoeString</li>
                  <li>.5: airplane (code for 5)</li>
                </ul>
                <p>
                  Association: On the yogurt can&apos;s lid, the White House. On its
                  side, a shoestring. On the
                  <strong>bottom</strong>, an airplane.
                </p>
                <p>Fixation: Fixation place -&gt; yogurt.</p>
                <h5>4.1.4. Utigord | Norway | 610 m</h5>
                <p>
                  Support Image: &quot;rubber band&quot; (4.1.4)
                </p>
                <p>Base: &quot;Utigord&quot; -&gt; U + tiger. A tiger shaped like the letter U.</p>
                <p>Elements:</p>
                <ul>
                  <li>Norway: Viking&apos;s boat</li>
                  <li>610: PaNaMa hat</li>
                </ul>
                <p>
                  Association: On the tiger&apos;s top, the boat. On its
                  <strong>bottom</strong>, the panama hat.
                </p>
                <p>Fixation: Rubber band -&gt; tiger.</p>
                <h5>4.1.5. Sutherland | New Zealand | 580 m</h5>
                <p>
                  Support Image: &quot;Leather piece&quot; (4.1.5)
                </p>
                <p>
                  Base: &quot;Sutherland&quot; -&gt; lUTHERan (church) + LAND. Grass
                  around a church.
                </p>
                <p>Elements:</p>
                <ul>
                  <li>
                    New Zealand: a golden ring (from Lord of the Rings)
                  </li>
                  <li>580: FLaMingo</li>
                </ul>
                <p>
                  Association: On the church roof, the golden ring. In the
                  <strong>entrance</strong>, a flamingo.
                </p>
                <p>Fixation: Leather piece -&gt; church.</p>
                <h5>4.2.1. Victoria | Africa | 120 m</h5>
                <p>
                  Support Image: &quot;Top plastic part&quot; (of the stapler) (4.2.1)
                </p>
                <p>Base: &quot;Victoria&quot; -&gt; victory medal.</p>
                <p>
                  Association: In the medal&apos;s hole, a pyramid (Africa). On the
                  <strong>bottom</strong>, some oiNTMent (120).
                </p>
                <p>Fixation: Top plastic part -&gt; medal.</p>
                <h5>4.2.2. Iguassu | South America | 72 m</h5>
                <p>
                  Support Image: &quot;Part connection area&quot; (4.2.2)
                </p>
                <p>Base: &quot;Iguassu&quot; -&gt; iguana.</p>
                <p>
                  Association: In the iguana&apos;s mouth, a beach chair (South
                  America). On its
                  <strong>tail</strong>, a SHaRk (72).
                </p>
                <p>Fixation: Connection area -&gt; iguana.</p>
                <h5>4.2.3. Boyoma | Africa | 60 m</h5>
                <p>
                  Support Image: &quot;Staples&quot; (4.2.3)
                </p>
                <p>
                  Base: &quot;Boyoma&quot; -&gt; BOY + OMelette. A boy with an omelette
                  on his head.
                </p>
                <p>
                  Association: On the boy&apos;s shoulder, a pyramid (Africa). In his
                  <strong>hand</strong>, a PuMa (60).
                </p>
                <p>Fixation: Staples -&gt; Boy.</p>
                <h5>4.2.4. Niagara | North America | 51 m</h5>
                <p>
                  Support Image: &quot;Staple&apos;s pusher&quot; (4.2.4)
                </p>
                <p>
                  Base: &quot;Niagara&quot; -&gt; Funnel (because the waterfall looks
                  like one).
                </p>
                <p>
                  Association: In the funnel&apos;s broad part, the White House
                  (North America). In its
                  <strong>narrow part</strong>, a FiN (51).
                </p>
                <p>Fixation: Staple&apos;s pusher -&gt; funnel.</p>
                <p>
                  Your Mission: Repeat this table from memory. As you recall the
                  images, speak the full information out loud. For example, when
                  you see the angel with the beach chair, animal, and rake, say:
                  &quot;The Angel Waterfall is in South America; its height is 1054
                  meters.&quot; This active recall will make the names stick.
                </p>
                <h4>Table 2: Planets of Our Solar System</h4>
                <p>
                  Let&apos;s use the
                  <strong>Regularity Finding Technique</strong> here to simplify the
                  data before we even start.
                </p>
                <ul>
                  <li>
                    The first two planets have a zero before the decimal; we can
                    ignore that and add it back during recall.
                  </li>
                  <li>
                    Earth&apos;s data is just &quot;1&quot; and &quot;1&quot;, so we don&apos;t need to
                    memorize it at all.
                  </li>
                </ul>
                <h5>4.3.1. 1 astronomical unit = 149.6 million km</h5>
                <p>
                  Support Image: &quot;Top metal part&quot; (of the paper punch)
                </p>
                <p>
                  Base: &quot;astronomical unit&quot; -&gt; a unit made of two
                  telescopes.
                </p>
                <p>
                  Association: On the top of the unit, an iNVoiCe (149). On the
                  <strong>bottom</strong>, an aXe (6).
                </p>
                <p>Fixation: Top metal part -&gt; unit of telescopes.</p>
                <h5>4.3.2. Mercury | 0.387 AU | 0.24 years</h5>
                <p>
                  Support Image: &quot;Parts connection area&quot; (4.3.2)
                </p>
                <p>Base: &quot;Mercury&quot; -&gt; an old Mercury car.</p>
                <p>
                  Association: On the car&apos;s sign, a BouLDer (387). In the
                  <strong>CD-Player</strong>, a ToWel (24).
                </p>
                <p>Fixation: Connection area -&gt; Mercury car.</p>
                <h5>4.3.3. Venus | 0.723 AU | 0.62 years</h5>
                <p>
                  Support Image: &quot;spring&quot; (4.3.3)
                </p>
                <p>Base: &quot;Venus&quot; -&gt; Venus statue.</p>
                <p>
                  Association: On the statue&apos;s head, a STuB (723). Instead of a
                  nose, a
                  <strong>Pizza</strong> (62).
                </p>
                <p>Fixation: Venus statue in the spring.</p>
                <h5>4.3.4. Earth | 1 AU | 1 year</h5>
                <p>
                  Support Image: &quot;Size line&quot; (4.3.4)
                </p>
                <p>
                  Just fix the planet Earth to the size line. No other data
                  needed!
                </p>
                <h5>4.3.5. Mars | 1.524 AU | 1.88 years</h5>
                <p>
                  Support Image: &quot;Stand&quot; (4.3.5)
                </p>
                <p>Base: &quot;Mars&quot; -&gt; Mars chocolate bar.</p>
                <p>
                  Association: We&apos;ll split the numbers as 1-524 and 1-88.
                </p>
                <ul>
                  <li>Part 1 -&gt; Nose (1)</li>
                  <li>Part 2 -&gt; FooTWear (524)</li>
                  <li>Part 3 -&gt; NuGGet (188)</li>
                </ul>
                <p>Fixation: Stand -&gt; Mars bar.</p>
                <h5>4.4.1. Jupiter | 5.203 AU | 11.86 years</h5>
                <p>
                  Support Image: &quot;Eraser&quot; (4.4.1)
                </p>
                <p>Base: &quot;Jupiter&quot; -&gt; Juniper.</p>
                <p>
                  Association: On the juniper&apos;s berry, an airplane (5). On its
                  leaf, a HaMBurger (203). On the stem, an oNioN (11). On the
                  <strong>root</strong>, an eLePhant (86).
                </p>
                <p>Fixation: Eraser -&gt; juniper.</p>
                <h5>4.4.2. Saturn | 9.539 AU | 29.46 years</h5>
                <p>
                  Support Image: &quot;Metallic ring&quot; (4.4.2)
                </p>
                <p>Base: Saturn with its rings.</p>
                <p>
                  Association: On the outer rings, a Cookie (9). On the inner
                  rings, a RuBiC (539) cube. On the planet&apos;s pole, a HaCksaw
                  (29). On the
                  <strong>equator</strong>, a ViPer (46).
                </p>
                <p>Fixation: Metallic ring -&gt; Saturn.</p>
                <h5>4.4.3. Uranus | 19.18 AU | 84.02 years</h5>
                <p>
                  Support Image: &quot;Body&quot; (of the pencil) (4.4.3)
                </p>
                <p>Base: &quot;Uranus&quot; -&gt; Tyrannosaurus (T-Rex).</p>
                <p>
                  Association: In the T-Rex&apos;s eye, a NeCktie (19). In its teeth,
                  an aNGel (18). On its top arm, an OLiVe (84). On its bottom
                  <strong>leg</strong>, Hair (02).
                </p>
                <p>Fixation: Pencil body -&gt; T-Rex.</p>
                <h5>4.4.4. Neptune | 30.07 AU | 164.52 years</h5>
                <p>
                  Support Image: &quot;Sharp part&quot; (4.4.4)
                </p>
                <p>Base: &quot;Neptune&quot; -&gt; trident of Neptune.</p>
                <p>
                  Association: On the trident&apos;s point, a BeaM (30). On the fork,
                  a Deer (07). On the handle, a NaPKin (164). On the
                  <strong>foundation</strong>, a FooT (52).
                </p>
                <p>Fixation: Sharp part -&gt; trident.</p>
                <h5>4.4.5. Pluto | 39.44 AU | 247.70 years</h5>
                <p>
                  Support Image: &quot;Slate pencil&quot; (4.4.5)
                </p>
                <p>Base: &quot;Pluto&quot; -&gt; the animated dog Pluto.</p>
                <p>
                  Association: Connect a BiCycle (39), KiWi (44), TWeeD (247),
                  and DoMino (70) to four different parts of Pluto.
                </p>
                <p>Fixation: Slate pencil -&gt; Pluto.</p>
                <h4>Your Mission for This Lesson</h4>
                <ul>
                  <li>
                    Achieve flawless recall of all the information from today&apos;s
                    lesson (4.1.1 to 4.4.5).
                  </li>
                  <li>
                    Master the repetition techniques with the entire set of data
                    you&apos;ve learned so far (1.1.1 to 4.4.5).
                  </li>
                  <li>
                    Technique 1 (Fast-View): Practice scrolling through your
                    support images and the association bases fixed to them at a
                    speed of 1-2 images per second, in complete mental silence.
                  </li>
                  <li>
                    Technique 2 (Full Decode): Practice reading the information
                    smoothly and confidently from the images, without pauses.
                  </li>
                  <li>
                    Technique 3 (Multi-Sensory Fix): If you encounter any new
                    three-digit number codes, take a moment to fix them by
                    imagining the image, mentally drawing the number on it, and
                    saying the number to yourself.
                  </li>
                </ul>
                <p>
                  You&apos;re learning to organize and access huge amounts of data
                  inside your own mind. This is an incredible achievement. Keep
                  up the great practice!
                </p>
              </section>
              <hr />
              <section id="lesson-23" className="scroll-mt-24">
                <h2>Lesson 23</h2>
                <h3>Creating a Personal Information Block</h3>
                <p>
                  Welcome to your final lesson in the &quot;Your First Data Base&quot;
                  course! You&apos;ve learned how to memorize everything from
                  historical dates to complex formulas. Now, we&apos;re going to
                  bring it all together to create a personal block of
                  information—a complete profile for a single person.
                </p>
                <p>Let&apos;s activate our final set of support images.</p>
                <p>Quick Visualization Practice:</p>
                <ul>
                  <li>
                    4.5 - Piano: Music print stand, Keyboard lid, Keyboard,
                    Pedal stand, Pedal.
                  </li>
                  <li>
                    4.6 - Air balloon: Top, Middle section, Air heater, Basket,
                    Sand bag.
                  </li>
                </ul>
                <h4>Organizing Information About a Person</h4>
                <p>
                  When you have miscellaneous data about one person, the best
                  approach is to dedicate a sequence of support images just for
                  them.
                </p>
                <p>
                  The very first support image in the sequence should always
                  hold the person&apos;s
                  <strong>distinctive feature</strong>, just like we practiced in
                  Lesson 15. This feature becomes the main anchor for all their
                  other information.
                </p>
                <p>
                  Let&apos;s memorize a complete (imaginary) profile for one person.
                </p>
                <h5>4.5.1. The Distinctive Feature: &quot;Spectacles&quot;</h5>
                <p>
                  Support Image: &quot;Music print stand&quot; (4.5.1)
                </p>
                <p>
                  Connection: Imagine the music print stand is holding a pair of
                  spectacles. Remember, the support image always comes first in
                  the pair.
                </p>
                <h5>
                  4.5.2. Surname, Name, and Middle Name: Jones, James Earl
                </h5>
                <p>
                  Support Image: &quot;Keyboard lid&quot; (4.5.2)
                </p>
                <p>
                  Base: The surname is always the base. &quot;Jones&quot; -&gt; Indiana
                  <strong>Jones</strong> -&gt; a bull-whip.
                </p>
                <p>Elements:</p>
                <ul>
                  <li>James: a can of JAM.</li>
                  <li>Earl: a pearl.</li>
                </ul>
                <p>
                  Association: On the bull-whip&apos;s handle, see the can of jam.
                  On the
                  <strong>whip itself</strong>, see a pearl.
                </p>
                <p>Fixation: Keyboard lid -&gt; bull-whip.</p>
                <h5>4.5.3. Phone number: 590-23-42</h5>
                <p>
                  Support Image: &quot;Keyboard&quot; (4.5.3)
                </p>
                <p>
                  This information is all numbers (alpha codes), so
                  there&apos;s no natural base. In this case, the
                  <strong>support image itself becomes the base</strong>.
                </p>
                <p>
                  Association: Select three parts of the keyboard and connect
                  the number images directly to them.
                </p>
                <ul>
                  <li>Part 1 -&gt; Fluffy CoMmode (590)</li>
                  <li>Part 2 -&gt; Tablet (23)</li>
                  <li>Part 3 -&gt; WaTermelon (42)</li>
                </ul>
                <p>
                  No fixation step is needed because the association is built
                  <strong>on the support image</strong>.
                </p>
                <h5>4.5.4. Address: Ocean Street, block 40, apartment 2</h5>
                <p>
                  Support Image: &quot;Pedal stand&quot; (4.5.4)
                </p>
                <p>
                  Base: The street name, &quot;Ocean,&quot; is a strong image. Let&apos;s use
                  a
                  <strong>cramp-fish (electric ray)</strong>.
                </p>
                <p>Elements: 40 (KiMono) and 2 (Hair).</p>
                <p>
                  Association: In the cramp-fish&apos;s mouth, a kimono. On its
                  <strong>gills</strong>, some hair.
                </p>
                <p>Fixation: Pedal stand -&gt; cramp-fish.</p>
                <h5>4.5.5. Car number: t 723 rp</h5>
                <p>
                  Support Image: &quot;Pedal&quot; (4.5.5)
                </p>
                <p>
                  Association: Rearrange for easier memorization: &quot;trp - 723&quot;.
                  This becomes
                  <strong>ToRPedo + STUB (723)</strong>.
                </p>
                <p>Fixation: Pedal -&gt; torpedo.</p>
                <h5>4.6.1. Cell phone: 8-901-735-15-74</h5>
                <p>
                  Support Image: &quot;Air balloon&apos;s top&quot; (4.6.1)
                </p>
                <p>Association (on the support image):</p>
                <ul>
                  <li>
                    Part 1 -&gt;
                    <strong>CeMeNt (901)</strong>
                  </li>
                  <li>
                    Part 2 -&gt;
                    <strong>SaBRe (735)</strong>
                  </li>
                  <li>
                    Part 3 -&gt;
                    <strong>NaRcissus (15)</strong>
                  </li>
                  <li>
                    Part 4 -&gt;
                    <strong>SaW (74)</strong>
                  </li>
                </ul>
                <p>(No need to memorize the &quot;8&quot;).</p>
                <p>
                  Take a moment to analyze the difference between memorizing the
                  address and the phone number. The address had a natural base
                  (&quot;Ocean&quot;), so we built the association on that and then fixed
                  it. The phone number was just codes, so we built the
                  association directly on the support image. This is a key
                  principle!
                </p>
                <h5>4.6.2. Pager number (operator): 970-00-03</h5>
                <p>
                  Support Image: &quot;Air balloon&apos;s middle&quot; (4.6.2)
                </p>
                <p>Association:</p>
                <ul>
                  <li>
                    Part 1 -&gt;
                    <strong>CoSMonaut (970)</strong>
                  </li>
                  <li>
                    Part 2 -&gt;
                    <strong>two casks (00)</strong>
                  </li>
                  <li>
                    Part 3 -&gt;
                    <strong>Bull (03)</strong>
                  </li>
                </ul>
                <h5>4.6.3. Telephone subscriber number: 62390</h5>
                <p>
                  Support Image: &quot;Air heater&quot; (4.6.3)
                </p>
                <p>Association: Split the number into 623-90.</p>
                <ul>
                  <li>Fire area -&gt; Pink HuB (623)</li>
                  <li>Handle -&gt; CaMera (90)</li>
                </ul>
                <h5>4.6.4. Office number: 421-30-06</h5>
                <p>
                  Support Image: &quot;Basket&quot; (4.6.4)
                </p>
                <p>Association:</p>
                <ul>
                  <li>
                    Part 1 -&gt;
                    <strong>Wood HaNgar (421)</strong>
                  </li>
                  <li>
                    Part 2 -&gt;
                    <strong>BeaM (30)</strong>
                  </li>
                  <li>
                    Part 3 -&gt;
                    <strong>aXe (06)</strong>
                  </li>
                </ul>
                <h5>4.6.5. Fax: 489-86-47</h5>
                <p>
                  Support Image: &quot;Sand bag&quot; (4.6.5)
                </p>
                <p>Association:</p>
                <ul>
                  <li>
                    Part 1 -&gt;
                    <strong>VoLCano (489)</strong>
                  </li>
                  <li>
                    Part 2 -&gt;
                    <strong>eLePhant (86)</strong>
                  </li>
                  <li>
                    Part 3 -&gt;
                    <strong>VaSe (47)</strong>
                  </li>
                </ul>
                <h4>Your Final Mission &amp; Course Wrap-Up</h4>
                <p>
                  Congratulations! You have successfully built your first
                  100-unit database and learned 25 different techniques for
                  memorizing information.
                </p>
                <p>
                  Your final mission for this course is to solidify this
                  knowledge.
                </p>
                <ol>
                  <li>
                    Master Navigation: Practice moving freely through your
                    support image system. Learn to find any piece of information
                    quickly by its number.
                  </li>
                </ol>
                <p>
                  Example Drill: Find item 3.1.4. You&apos;d think:
                  <strong>
                    Door -&gt; Handle (3rd part) -&gt; Clothes washer (1st in
                    sequence) -&gt; Lid (4th part) -&gt; Kiss mark -&gt; Recall the
                    password phrase.
                  </strong>
                </p>
                <p>
                  Another Drill: Find item 4.1.5. You&apos;d think:
                  <strong>
                    Door -&gt; Lock (4th part) -&gt; Slingshot (1st in sequence)
                    -&gt; Leather piece (5th part) -&gt; Church association -&gt;
                    Decode the waterfall info.
                  </strong>
                </p>
                <ol start={2}>
                  <li>
                    Practice Random Recall: Use the Alpha Codes section to test yourself
                    with random codes (e.g., 2.2.1) and practice finding the information in your memory
                    from a random starting point. This will make your recall
                    incredibly fast and flexible.
                  </li>
                  <li>
                    Make Repetition a Habit: Continue to use your free time to
                    review the connections you&apos;ve made, especially the links
                    between your support images and the association bases
                    attached to them.
                  </li>
                </ol>
                <p>
                  There will be a control test in the next phase of your
                  training, where you&apos;ll need to recall 30 information messages
                  from this course in a limited time.
                </p>
                <p>
                  You have built an incredible foundation. The skills you&apos;ve
                  developed here will serve you in every area of your life. The
                  key, as always, is practice. Keep training, keep building, and
                  keep expanding the power of your amazing memory. Well done!
                </p>
              </section>

              <div className="flex justify-center mt-16">
                <LessonCompleteButton lessonSlug="expert" label="Your First Database" />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
