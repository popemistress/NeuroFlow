"use client";

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { 
  ArrowRight, 
  CheckCircle, 
  FileText, 
  Lightbulb, 
  Home, 
  DoorClosed, 
  Search, 
  Cog, 
  Archive, 
  Calendar, 
  Smile, 
  Phone, 
  MapPin, 
  Globe, 
  Wrench, 
  Languages, 
  Book, 
  FastForward, 
  Repeat,
  BrainCircuit,
  Sparkles,
  Zap,
  Star,
  Quote,
  HelpCircle
} from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-body text-foreground relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <motion.div
          className="absolute top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Header */}
      <motion.header 
        className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <BrainCircuit className="h-8 w-8 text-primary" />
            </motion.div>
            <span className="font-headline text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Neuro Academy
            </span>
          </motion.div>
          <div className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" asChild>
                <Link href="/enrollment">
                  Enrollment
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" asChild>
                <Link href="/faqs" className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  FAQs
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild className="bg-gradient-to-r from-primary to-accent">
                <Link href="/auth/register">Register</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="relative py-20 text-center md:py-32">
          <div className="container relative z-10 mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-6 px-4 py-2 text-sm" variant="outline">
                <Sparkles className="mr-2 h-4 w-4" />
                Transform Your Memory Today
              </Badge>
            </motion.div>
            
            <motion.h1 
              className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text font-headline text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl md:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              The Neuro Academy
            </motion.h1>
            
            <motion.p 
              className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Your Guide to a Powerful Memory. Unlock Your Brain&apos;s Potential.
            </motion.p>
            
            <motion.div 
              className="mt-10 flex justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-lg px-8">
                  <Link href="/manual">
                    Begin Your Transformation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="py-16 bg-secondary/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <motion.h2 
              className="text-3xl font-bold text-center mb-12 font-headline text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              The Core Principles: How It Works
            </motion.h2>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { icon: FileText, title: "Information + Images", desc: "Convert any abstract piece of information into a concrete, dual image." },
                { icon: Lightbulb, title: "Images + Connections", desc: "Create a memorable story or visual link. Your brain remembers stories better than facts." },
                { icon: Home, title: "Connections + Storage", desc: "Place connected images in a pre-memorized mental location—your \"Memory Palace\"." },
                { icon: CheckCircle, title: "Review Permanence", desc: "Use specific repetition techniques to move information to long-term memory." }
              ].map((item, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 bg-background/50 backdrop-blur-sm border-primary/20">
                    <CardContent className="flex flex-col items-center text-center p-6">
                      <motion.div
                        className="p-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <item.icon className="w-8 h-8 text-primary"/>
                      </motion.div>
                      <h3 className="font-headline text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        
        {/* Building Your Memory Palace */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.h2 
              className="text-3xl font-bold text-center mb-12 font-headline"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Building Your Memory Palace: The 4-Level System
            </motion.h2>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { icon: DoorClosed, title: "Level 1: The Entry Point", desc: "Your Front Door. The main entrance to your system." },
                { icon: Search, title: "Main Categories", desc: "4 Parts of the Door (e.g., Number Plate, Porthole, Handle, Lock). Each part is a 'filing cabinet'." },
                { icon: Cog, title: "Sub-Categories", desc: "5 Objects per Part. A sequence of random, memorable objects is linked to each door part." },
                { icon: Archive, title: "Storage Slots", desc: "5 Parts per Object. Each object has distinct parts for detailed information." }
              ].map((item, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-background to-secondary/30 border-accent/20">
                    <CardContent className="flex flex-col items-center text-center p-6">
                      <motion.div
                        className="p-4 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 mb-4"
                        whileHover={{ scale: 1.2 }}
                      >
                        <item.icon className="w-8 h-8 text-accent"/>
                      </motion.div>
                      <h3 className="font-headline text-xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* What You Can Memorize */}
        <section className="py-16 bg-secondary/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <motion.h2 
              className="text-3xl font-bold text-center mb-12 font-headline text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              What You Can Memorize: 25+ Information Types
            </motion.h2>
            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { icon: Calendar, label: "Schedules & Dates" },
                { icon: Smile, label: "Faces & Names" },
                { icon: Phone, label: "Phone Numbers" },
                { icon: MapPin, label: "Addresses" },
                { icon: Globe, label: "Geographic Lists" },
                { icon: Wrench, label: "Technical Terms" },
                { icon: Languages, label: "Foreign Languages" },
                { icon: Book, label: "Anecdotes" }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="flex flex-col items-center text-center group cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.div
                    className="p-3 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 mb-2 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="w-8 h-8 text-primary"/>
                  </motion.div>
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        
        {/* Core Training Techniques */}
        <section className="py-20 sm:py-24">
          <div className="container mx-auto px-4">
            <motion.div 
              className="mx-auto mb-16 max-w-2xl text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl mb-4">
                Core Training Techniques
              </h2>
              <p className="text-muted-foreground text-lg">
                Master these essential methods to supercharge your memory
              </p>
            </motion.div>

            <motion.div 
              className="grid gap-8 md:grid-cols-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { icon: FastForward, title: "Quick Image Scrolling", purpose: "Rapidly refresh the visual connections.", how: "Mentally 'scroll' through your images at high speed without saying their names." },
                { icon: Search, title: "Full Decoding", purpose: "Strengthen the link between the image and its meaning.", how: "Look at your mental image and say the full piece of information out loud." },
                { icon: Repeat, title: "Number/Symbol Reinforcement", purpose: "Build automatic, reflexive recall for codes.", how: "See the image, mentally draw the number behind it, and say the number." }
              ].map((item, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-background via-secondary/20 to-background border-primary/20">
                    <CardHeader>
                      <motion.div
                        className="mx-auto p-4 rounded-full bg-gradient-to-br from-primary to-accent mb-4"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <item.icon className="w-10 h-10 text-white" />
                      </motion.div>
                      <CardTitle className="font-headline text-center">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-center">
                      <div>
                        <p className="font-semibold text-primary">Purpose:</p>
                        <p className="text-sm">{item.purpose}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-accent">How:</p>
                        <p className="text-sm text-muted-foreground">{item.how}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-secondary/30 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <motion.div 
              className="mx-auto mb-16 max-w-2xl text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl mb-4 text-primary">
                What Our Students Are Saying
              </h2>
              <p className="text-muted-foreground text-lg">
                Real results from people who transformed their memory with Neuro Academy
              </p>
            </motion.div>

            <motion.div 
              className="mx-auto max-w-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {[
                    {
                      name: "Sarah Mitchell",
                      role: "Medical Student",
                      content: "Okay, so I was literally drowning in anatomy terms last semester. Then I found this Memory Palace thing and... wow. I'm talking entire systems memorized in a few hours. It's like my brain finally got the instruction manual it needed!",
                      rating: 5
                    },
                    {
                      name: "David Chen",
                      role: "Software Engineer",
                      content: "As someone who needs to remember countless APIs and technical concepts, this platform has been a game-changer. The Link Method and Memory Palace Method are incredibly powerful for connecting related information. Highly recommend!",
                      rating: 5
                    },
                    {
                      name: "Emily Rodriguez",
                      role: "Language Teacher",
                      content: "Honestly? I've tried SO many memory systems over the years. But this one just hits different. The way they combine visuals, stories, and repetition... chef's kiss. My students keep asking how I remember every vocabulary word instantly. This is my secret weapon!",
                      rating: 5
                    },
                    {
                      name: "Michael Thompson",
                      role: "Business Executive",
                      content: "Remembering names, faces, and key details in meetings used to be my weakness. The techniques taught here, especially for faces and names, have transformed my professional relationships. The investment paid off immediately.",
                      rating: 5
                    },
                    {
                      name: "Lisa Wang",
                      role: "Graduate Student",
                      content: "The 4-level system? Pure genius. Like, why didn't anyone teach me this in undergrad?! Breaking everything into chunks and storing them in mental locations makes recall feel like cheating. I've literally aced every exam since I started. No joke.",
                      rating: 5
                    },
                    {
                      name: "James Patterson",
                      role: "Public Speaker",
                      content: "Being able to deliver speeches without notes has elevated my career. The Quick Image Scrolling technique helps me rehearse mentally anywhere. The entire curriculum is well-structured and easy to follow, even for beginners.",
                      rating: 5
                    },
                    {
                      name: "Rachel Green",
                      role: "High School Teacher",
                      content: "Not gonna lie, I was super skeptical at first. But then I started using it and... yeah, I'm a believer now. I can remember all 150 of my students' names instantly, and my lesson plans? They're just there in my head when I need them. Worth every penny!",
                      rating: 5
                    },
                    {
                      name: "Alex Kumar",
                      role: "Competitive Memory Athlete",
                      content: "Even as someone experienced with memory techniques, Neuro Academy refined my skills significantly. The Number/Symbol Reinforcement and Full Decoding methods are top-tier. The platform's organization and tools make training systematic and fun.",
                      rating: 5
                    },
                    {
                      name: "Jennifer Martinez",
                      role: "Legal Professional",
                      content: "So case law used to take me WEEKS to memorize. Now? Days. With better retention too! The way they combine Memory Palace, Link Method, and all the review strategies... it's like they actually understand how our brains work. Finally, something that delivers on its promises!",
                      rating: 5
                    }
                  ].map((testimonial, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-1">
                        <Card className="h-full hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-primary/20">
                          <CardContent className="p-6 flex flex-col h-full">
                            <div className="flex items-center gap-1 mb-4">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                              ))}
                            </div>
                            <Quote className="w-8 h-8 text-primary/30 mb-3" />
                            <p className="text-muted-foreground mb-6 flex-grow italic">
                              &quot;{testimonial.content}&quot;
                            </p>
                            <div className="border-t border-primary/10 pt-4">
                              <p className="font-semibold text-foreground">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" />
                <CarouselNext className="hidden md:flex" />
              </Carousel>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Zap className="w-16 h-16 mx-auto mb-6 text-primary" />
              <h2 className="font-headline text-4xl font-bold mb-6">
                Ready to Transform Your Memory?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join thousands of students who have already unlocked their brain&apos;s full potential
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" asChild className="bg-gradient-to-r from-primary to-accent text-lg px-12 py-6">
                  <Link href="/auth/register">
                    Start Your Journey Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-secondary/50 backdrop-blur-sm py-8 border-t border-primary/10 relative z-10">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Neuro Academy. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
