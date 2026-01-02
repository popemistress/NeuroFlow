'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BrainCircuit,
  ArrowLeft,
  CheckCircle,
  Sparkles,
  Zap,
  BookOpen,
  Users,
  Shield,
  Trophy,
  Star,
  Quote,
  Globe,
  Clock,
  Target,
  Award,
  Lightbulb,
  FileText,
  MessageSquare
} from 'lucide-react';

const benefits = [
  "Remember everything from your lectures and study materials to your daily to-do lists and everyone you meet",
  "Unlock your imagination and develop powerful visualization skills you didn't know you had",
  "Learn any language in months instead of years—yes, even the tricky ones with different alphabets",
  "Hold your own in conversations about any topic, even with experts in their field",
  "Feel a genuine boost in confidence as you realize just how powerful your mind really is",
  "Stay focused for hours without getting tired, whether you're studying or working on complex projects",
  "Pull up any information you need from your mental library, exactly when you need it",
  "Excel in school—ace your tests, impress your teachers, and actually enjoy learning",
  "Absorb information as you read it, so you remember lists, numbers, and details without extra effort",
  "Feel calmer and less anxious—a strong, trained mind naturally reduces stress and worry",
  "Impress people with your memory skills (they'll think you have superpowers!)",
  "Connect with like-minded people who are all working to unlock their brain's full potential",
  "Notice real improvements from your very first lesson, with life-changing results in just 60 days",
  "Choose how long you keep information—whether you need it for 10 minutes or 10 years",
  "Finally overcome attention challenges like ADD and ADHD through focused mental training",
  "Keep your brain healthy and sharp, reducing your risk of memory-related diseases as you age"
];

const testimonials = [
  {
    name: "Rebecca L",
    age: 19,
    location: "UK",
    title: "Definitely worth the money!",
    content: "This course is definitely worth the money and time for the results you achieve. The lessons gradually ease you in to new methods and the help and supervision available is first rate. Support questions are always answered quickly and helpfully.",
    rating: 5
  },
  {
    name: "Joe Nowakowski",
    age: 46,
    location: "US",
    title: "Far exceeded my expectations!",
    content: "The course is everything that it was promised and more. The results have far exceeded my expectations. It really is amazing what the human mind is capable of doing. Thank you very much for helping me develop this amazing skill!",
    rating: 5
  },
  {
    name: "Bill Chan",
    age: 27,
    location: "Australia",
    role: "Business Owner",
    title: "Truly phenomenal",
    content: "I started the course with the thought: 'Is it for real? Can I achieve what other people have been saying?' I now do not have even a tiny little doubt about the genuine effectiveness of this course. Thanks for the very good work you have been doing.",
    rating: 5
  },
  {
    name: "Roger Bellis",
    location: "Massachusetts, USA",
    title: "HIGHLY recommend!",
    content: "To anyone who is skeptical, don't be. This course is worth putting in the time and effort to get real results that you can put to practical use starting immediately. I promise that you absolutely will not be let down in any way, shape, or form!",
    rating: 5
  }
];

const modules = [
  { name: "Foundation Techniques", value: "$147", icon: BookOpen },
  { name: "Your First Database", value: "$197", icon: Target },
  { name: "Learning Languages", value: "$147", icon: Globe },
  { name: "Textual Information", value: "$247", icon: FileText },
  { name: "Codes and Passwords", value: "$197", icon: Shield },
  { name: "Unlimited Instructor Support", value: "$397", icon: Users },
  { name: "Exclusive Private Forum", value: "$97", icon: MessageSquare },
  { name: "Memory Training Software", value: "$147", icon: Zap }
];

export default function EnrollmentPage() {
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
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <BrainCircuit className="h-8 w-8 text-primary group-hover:text-accent transition-colors" />
            </motion.div>
            <span className="font-headline text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              NeuroFlow System
            </span>
          </Link>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" asChild>
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          
          {/* Hero Section */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-gradient-to-r from-primary to-accent text-white px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Your Memory Transformation Starts Here
            </Badge>
            <h1 className="font-headline text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              What If You Could Remember<br />Absolutely Anything?
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              You already have an incredible supercomputer inside your head. Let's unlock it together. 
              The NeuroFlow System (NFS) will show you how to tap into memory abilities you didn't know you had.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-lg px-12 py-6">
                Start Your Journey Now
                <Zap className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* What You Can Memorize */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-2xl bg-gradient-to-br from-background/80 to-secondary/50 backdrop-blur-sm border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl md:text-4xl mb-4">
                  What Can You Actually Remember?
                </CardTitle>
                <p className="text-muted-foreground text-lg">
                  Honestly? Pretty much anything. Here's what our students regularly memorize:
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    "Phone numbers", "Addresses", "Faces and names", "Foreign languages",
                    "Lectures and presentations", "Technical terminology", "Historical dates",
                    "Mathematical formulas", "Entire books", "Passwords and codes",
                    "Shopping lists", "Meeting schedules"
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 p-4 rounded-lg bg-background/50 border border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Benefits Grid */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
                How This Changes Your Life
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Here's what happens when you train your memory with the NeuroFlow System:
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40">
                    <CardContent className="p-6 flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <p className="text-foreground leading-relaxed">{benefit}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Testimonials */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
                Don't Just Take Our Word For It
              </h2>
              <p className="text-muted-foreground text-lg">
                Here's what real students are saying about their experience:
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-background/90 to-secondary/30 backdrop-blur-sm border-primary/20">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                        ))}
                      </div>
                      <Quote className="w-10 h-10 text-primary/30 mb-4" />
                      <h3 className="font-bold text-xl mb-3 text-primary">{testimonial.title}</h3>
                      <p className="text-muted-foreground mb-6 italic leading-relaxed">
                        "{testimonial.content}"
                      </p>
                      <div className="border-t border-primary/10 pt-4">
                        <p className="font-semibold text-foreground">
                          {testimonial.name}{testimonial.age && `, ${testimonial.age}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.location}{testimonial.role && ` • ${testimonial.role}`}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Course Modules */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-2xl bg-gradient-to-br from-background/80 to-secondary/50 backdrop-blur-sm border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-3xl md:text-4xl mb-4">
                  Everything You Get With NFS
                </CardTitle>
                <p className="text-muted-foreground text-lg">
                  We've packed everything you need into one complete training system:
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-8">
                  {modules.map((module, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center justify-between p-6 rounded-lg bg-background/50 border border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <module.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-semibold text-lg">{module.name}</span>
                      </div>
                      <span className="text-primary font-bold text-lg">{module.value}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="border-t-2 border-primary/20 pt-6">
                  <div className="flex items-center justify-between text-2xl font-bold">
                    <span>TOTAL VALUE</span>
                    <span className="text-primary">$1,576</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Guarantee */}
          <motion.section
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-2xl bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm border-primary/30">
              <CardContent className="p-12 text-center">
                <Shield className="w-20 h-20 mx-auto mb-6 text-primary" />
                <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">
                  We've Got Your Back—Literally Forever
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
                  Look, we're so confident in the NeuroFlow System that we're offering something pretty unusual: 
                  a lifetime money-back guarantee. Not 30 days. Not 90 days. Your entire lifetime. 
                  If you ever feel like we didn't deliver on what we promised, just let us know and we'll refund you. 
                  No hassle, no questions. We can offer this because we've seen this system work for thousands of students.
                </p>
                <div className="flex flex-wrap justify-center gap-8 text-center">
                  <div>
                    <Trophy className="w-12 h-12 mx-auto mb-2 text-accent" />
                    <p className="font-semibold">Proven Results</p>
                  </div>
                  <div>
                    <Users className="w-12 h-12 mx-auto mb-2 text-accent" />
                    <p className="font-semibold">Expert Support</p>
                  </div>
                  <div>
                    <Award className="w-12 h-12 mx-auto mb-2 text-accent" />
                    <p className="font-semibold">Lifetime Access</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Final CTA */}
          <motion.section
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-2xl bg-gradient-to-br from-background/80 to-secondary/50 backdrop-blur-sm border-primary/20">
              <CardContent className="p-12">
                <Lightbulb className="w-16 h-16 mx-auto mb-6 text-primary" />
                <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">
                  So... Are You Ready?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Think about it: What would change in your life if you could remember anything you wanted? 
                  Your studies would be easier. Your work would be more impressive. Your confidence would soar. 
                  The NeuroFlow System can make that happen—and you'll start seeing results from your very first lesson.
                </p>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-xl px-16 py-8">
                    Yes, I'm Ready to Start
                    <Zap className="ml-2 h-6 w-6" />
                  </Button>
                </motion.div>
                <p className="text-sm text-muted-foreground mt-6">
                  <Clock className="w-4 h-4 inline mr-2" />
                  You'll notice improvements from day one
                </p>
              </CardContent>
            </Card>
          </motion.section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-secondary/50 backdrop-blur-sm py-8 border-t border-primary/10 relative z-10">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NeuroFlow System (NFS). All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
