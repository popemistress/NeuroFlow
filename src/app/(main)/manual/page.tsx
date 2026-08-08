"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Brain,
  BookOpen,
  Lightbulb,
  Target,
  CheckCircle,
  Layers,
  Wrench,
  Link as LinkIcon,
  Database,
  Lock,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Zap
} from 'lucide-react';

const tabs = [
  { id: 'intro', label: 'Introduction', icon: BookOpen, color: 'from-blue-500 to-cyan-500' },
  { id: 'part1', label: 'Chapter 1', icon: Target, color: 'from-purple-500 to-pink-500' },
  { id: 'part2', label: 'Chapter 2', icon: Brain, color: 'from-orange-500 to-red-500' },
  { id: 'part3', label: 'Chapter 3', icon: Layers, color: 'from-green-500 to-emerald-500' },
  { id: 'part4', label: 'Chapter 4', icon: Wrench, color: 'from-yellow-500 to-orange-500' },
  { id: 'part5', label: 'Chapter 5', icon: LinkIcon, color: 'from-indigo-500 to-purple-500' },
  { id: 'part6', label: 'Chapter 6', icon: Database, color: 'from-pink-500 to-rose-500' },
  { id: 'part7', label: 'Chapter 7', icon: Lock, color: 'from-teal-500 to-cyan-500' },
];

export default function ManualPage() {
  const [activeTab, setActiveTab] = useState('intro');

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Memory Primer" />

      <main className="flex-1 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
          <motion.div
            className="absolute top-0 -left-4 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-0 right-4 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative container mx-auto px-4 py-8 md:py-12 max-w-7xl">

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/10 via-background to-accent/10 shadow-2xl backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 animate-pulse" />
              <CardContent className="p-4 md:p-6 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <motion.div
                    className="p-2 rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Brain className="h-8 w-8 text-white" />
                  </motion.div>
                  <div className="flex-1 text-center md:text-left">
                    <motion.h1
                      className="font-headline text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      The NeuroFlow System
                    </motion.h1>
                    <motion.p
                      className="text-base md:text-lg text-muted-foreground flex items-center gap-2 justify-center md:justify-start"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Sparkles className="h-4 w-4 text-accent" />
                      Master Your Memory, Transform Your Life
                    </motion.p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <motion.div
                    key={tab.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      onClick={() => setActiveTab(tab.id)}
                      variant={isActive ? "default" : "outline"}
                      className={`w-full h-auto py-4 px-3 flex flex-col items-center gap-2 relative overflow-hidden group transition-all duration-300 ${isActive
                          ? 'bg-gradient-to-br from-orange-600 to-orange-700 text-white border-0 shadow-lg'
                          : 'hover:border-primary/50'
                        }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <Icon className={`h-6 w-6 ${isActive ? 'text-white' : 'text-primary'} relative z-10`} />
                      <span className="text-xs font-semibold text-center relative z-10 hidden sm:block">
                        {tab.label}
                      </span>
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1"
                        >
                          <CheckCircle className="h-5 w-5 text-white fill-current" />
                        </motion.div>
                      )}
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Content Area */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="shadow-2xl border-primary/20 bg-background/95 backdrop-blur-sm">
                <CardContent className="p-8 md:p-12">
                  <div className="prose prose-lg prose-invert prose-headings:font-headline prose-headings:text-primary prose-p:text-foreground/90 prose-strong:text-foreground prose-strong:font-semibold max-w-none space-y-4">

                    {activeTab === 'intro' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <p className="text-lg leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-2 first-letter:float-left">Welcome to The NeuroFlow System!</p>
                        <p className="leading-relaxed">I&apos;m thrilled you&apos;re here and ready to unlock the incredible power of your mind with The NeuroFlow System (NFS). This guide is your personal handbook, your theoretical base for everything we&apos;re about to build together. Think of it as the blueprint for your new, phenomenal memory.</p>
                        <p className="leading-relaxed">We&apos;re going to dive deep into how your memory actually works and explore all the fundamental techniques that make the NeuroFlow System so incredibly effective. You&apos;ll learn how to memorize virtually any type of information you can think of—from numbers and new languages to names, faces, and entire texts.</p>
                        <p className="leading-relaxed">A quick heads-up: some of the concepts we&apos;ll cover need a bit of hands-on practice to really click. This manual lays the groundwork, but the real magic happens when you pair this knowledge with practical training. The full NeuroFlow System course is a comprehensive and serious training discipline, unlike anything else out there. It's packed with over 400 pages of exercises designed to forge your memorization skills.</p>
                        <p className="leading-relaxed">And the best part? We&apos;re in this with you for the long haul. There are no time limits. Our goal is to work with you until you achieve the result you came for: a truly phenomenal memory.</p>
                        <p className="leading-relaxed">Think about it: you can&apos;t learn to ride a bike just by learning about it. You need to get on and practice! In the same way, the knowledge in this guide is your first step, but putting it into action is what will make you a master of memorization.</p>
                        <p className="leading-relaxed">With a trained memory, your potential is limitless. You can become anything you want, learn anything you set your mind to. Once you have this skill, you won&apos;t need five years at a university to become a programmer, for example. You&apos;ll have the ability to memorize entire programming manuals!</p>
                        <p className="leading-relaxed">A Quick Note Before We Begin</p>
                        <p className="leading-relaxed">Please take a look at our legal agreement. By reading this primer, you agree to these terms. If you don&apos;t agree with any of them, please don&apos;t proceed. If you&apos;re unsure about anything, it&apos;s always a good idea to seek professional legal advice.</p>
                        <div className="my-6">
                          <Link href="/manual/copyright">
                            <Button variant="outline" className="w-full md:w-auto">
                              <Sparkles className="h-4 w-4 mr-2" />
                              View Copyright & Legal Information
                            </Button>
                          </Link>
                        </div>
                        <p className="leading-relaxed">Alright, let&apos;s dive in!</p>
                      </motion.div>
                    )}

                    {activeTab === 'part1' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="mb-8">
                          <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                              <Target className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Chapter 1: Your Introduction to the System</h2>
                          </div>
                        </div>
                        <p className="leading-relaxed">The NeuroFlow System (NFS)</p>
                        <p className="leading-relaxed">Welcome to The NeuroFlow System. This isn&apos;t just another memory course; it&apos;s the most developed and practical system of memorization you&apos;ll find. It&apos;s specifically designed to help you efficiently memorize the useful, everyday information you encounter, especially while studying.</p>
                        <p className="leading-relaxed">What makes NFS different? It&apos;s free of clunky procedures and inefficient techniques that bog down other systems. NFS is the result of long, systematic research, built on the principles of classic mnemonics. Its theoretical foundation is a working model of memory — not a literal neuroscience claim, but a useful metaphor — that treats recall as reconstructive rather than a fixed, holographic-style "playback" of stored information.</p>
                        <p className="leading-relaxed">We&apos;ve taken mnemonic techniques from all over the world, refined them, and integrated them into one seamless system that meets three key criteria: simplicity, universality, and efficiency.</p>
                        <p className="leading-relaxed">Simplicity: The methods are easy to understand and master.</p>
                        <p className="leading-relaxed">Universality: The system allows you to memorize almost any type of information.</p>
                        <p className="leading-relaxed">Efficiency: You&apos;ll have full control over the memorization process and how information is stored in your brain.</p>
                        <p className="leading-relaxed">NFS is perfect for memorizing logically connected information, like phone numbers with names, precise dates, facts, anecdotes, and even entire speeches. But it doesn&apos;t stop there. It also allows you to effortlessly remember seemingly random information like lists of words, strings of numbers, and complex charts.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Most people think learning a few mnemonic tricks is enough. But that&apos;s just a tiny piece of the puzzle. The real keys to success are:</h3>
                        </div>
                        <p className="leading-relaxed">Forming the memorization skill through methodical practice of each technique.</p>
                        <p className="leading-relaxed">Performing auxiliary exercises to develop your visual thinking and sharpen your focus.</p>
                        <p className="leading-relaxed">Understanding how nutrition impacts your mind&apos;s ability to work at its peak.</p>
                        <p className="leading-relaxed">A common myth is that you can &quot;overload&quot; your brain with information the way you&apos;d fill up a hard drive. This mistaken idea became popular partly due to an old story about a mnemonics practitioner who supposedly suffered from headaches because of all the data he memorized. There is no known capacity limit on long-term memory storage in the way that myth implies — but that doesn&apos;t mean memorization is effortless. Any fatigue you feel during training is the real, natural result of your body and attention expending energy on a focused task, not a sign your memory is "full."</p>
                        <p className="leading-relaxed">The Science Behind It</p>
                        <p className="leading-relaxed">You can&apos;t create an effective memorization system without understanding how the brain actually locks in information. NFS provides a clear description of these memory mechanisms. We single out two ways the brain fixes connections: &quot;electric memory&quot; and &quot;reflex memory.&quot;</p>
                        <p className="leading-relaxed">We believe that visual (figurative) thinking is the foundation of the human mental process. Speech, on the other hand, is seen as a way to &quot;output&quot; information from one brain and &quot;input&quot; it into another. We actually recommend not using your &quot;inner voice&quot; for thinking because automatic speech patterns can be misleading and slow you down.</p>
                        <p className="leading-relaxed">The NFS system also introduces the concept of &quot;precise&quot; or &quot;sign&quot; information, something academic psychology doesn&apos;t distinguish. We&apos;ll explore why your brain reacts differently to various types of information—why some things stick automatically while others just don&apos;t seem to &quot;want&quot; to be memorized.</p>
                        <p className="leading-relaxed">A New Way of Thinking</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">We&apos;ll also look at a few philosophical concepts from a new angle:</h3>
                        </div>
                        <p className="leading-relaxed">Logic: We consider any connection whether created automatically by the brain or intentionally by you to be logical.</p>
                        <p className="leading-relaxed">Information: We distinguish between two types: information &quot;for a person&quot; and information &quot;for the brain.&quot; At its core, information is just an endless variety of combinations of repeated elements.</p>
                        <p className="leading-relaxed">Sense of Memorization: This is simply the sequential connection of elements within a piece of information.</p>
                        <p className="leading-relaxed">Understanding: To &quot;understand&quot; something means to be able to represent a spatially organized group of visual images in your imagination.</p>
                        <p className="leading-relaxed">How the System is Structured</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">We&apos;ve systematized every memorization technique. Any type of information you want to learn is memorized using a combination of a limited number of core methods. The entire process of memorization is broken down into four distinct stages:</h3>
                        </div>
                        <p className="leading-relaxed">Encoding the elements of information into visual images.</p>
                        <p className="leading-relaxed">The memorization process itself (connecting the images).</p>
                        <p className="leading-relaxed">Remembering the sequence of information.</p>
                        <p className="leading-relaxed">Fixing the information in your brain.</p>
                        <p className="leading-relaxed">All the techniques you&apos;ll learn are organized according to these four stages. We&apos;ll introduce the concept of an &quot;association&quot; as a group of images used to encode information, which is different from simply &quot;connecting images.&quot; The core thinking operation that consciously switches on your memory is the &quot;connection of images.&quot;</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">To help with speed memorization, we&apos;ll use alpha codes. Our system for encoding numbers is based on this alpha code:</h3>
                        </div>
                        <p className="leading-relaxed">1 = N</p>
                        <p className="leading-relaxed">2 = TH, Z</p>
                        <p className="leading-relaxed">3 = B</p>
                        <p className="leading-relaxed">4 = W, V, K</p>
                        <p className="leading-relaxed">5 = F, R</p>
                        <p className="leading-relaxed">6 = J, P, X</p>
                        <p className="leading-relaxed">7 = S, D</p>
                        <p className="leading-relaxed">8 = G, Q, L</p>
                        <p className="leading-relaxed">9 = C</p>
                        <p className="leading-relaxed">0 = M</p>
                        <p className="leading-relaxed">We provide alpha codes for two-digit and three-digit numbers in a reference guide to make this easy for you.</p>
                        <p className="leading-relaxed">A key difference in NFS is that we do not use creative phrases, sentences, or stories to aid memorization. We also don&apos;t use any emotional manipulation techniques. Our stance is that emotions don&apos;t have anything to do with memorization and only complicate the process.</p>
                        <p className="leading-relaxed">To remember texts, we don&apos;t memorize them word-for-word, but we get very close to the original, preserving the paragraph sequence and all the precise information. The more precise data a text contains, the more accurately you can memorize it.</p>
                        <p className="leading-relaxed">We define the &quot;skill of memorization&quot; as the dynamic interplay between visual thinking and attention. There&apos;s even a computer test you can use to track your progress and compare your skills with others. This skill is measured by the increase in your memorization abilities compared to an untrained person.</p>
                        <p className="leading-relaxed">Finally, we&apos;ll cover how to bring information to the reflex level of remembering, which is essential for things like foreign words, new alphabets, and alpha codes. We&apos;ve even established a school standard for memorizing alpha codes: 6 seconds per element. This allows us to calculate the standard time required to memorize different types of information. For example, an NFS student needs just 24 seconds to memorize a phone number.</p>
                        <p className="leading-relaxed">What You Can Achieve with NFS</p>
                        <p className="leading-relaxed">This system allows you to store hundreds, even thousands, of separate pieces of information (like phone numbers, historical dates, or definitions) with the ability to retrieve them instantly and selectively. You can even find all the information in your brain that contains the same element, like all the historical dates related to a specific year.</p>
                        <p className="leading-relaxed">Your memorization speed will depend on your training and the complexity of the information. When memorizing alpha codes for two-digit numbers, you can easily reach an average speed of 3 seconds per number after just a short period of training. That means you can memorize 100 two-digit numbers in just 5 minutes! The beginner&apos;s standard is 10 minutes (6 seconds per image).</p>
                        <p className="leading-relaxed">Normally, memorized data is erased automatically over time. But with our special information fixation technique, you can regulate how long data is stored in your brain from one hour to a lifetime. You can also overwrite information, like when you need to update a phone number in your memory. Information brought to the reflex level doesn&apos;t require repetition and is retained for life.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Are There Any Restrictions?</h3>
                        </div>
                        <p className="leading-relaxed">The volume of data you can memorize is limited by a few factors:</p>
                        <p className="leading-relaxed">The number of auxiliary supporting images you have previously memorized.</p>
                        <p className="leading-relaxed">Your personal speed of memorization.</p>
                        <p className="leading-relaxed">The natural weariness that comes with any focused mental effort.</p>
                        <p className="leading-relaxed">The necessity to fix and repeat previously memorized data.</p>
                        <p className="leading-relaxed">Speed memorization is only possible if you&apos;ve already learned the alpha codes by heart. For random information, the speed is slower because you have to encode it into images on the fly.</p>
                        <p className="leading-relaxed">Everything in NFS is based on performing mental operations with visual images in your imagination. If you&apos;re someone who doesn&apos;t like to or can&apos;t manage this, you might be better off with other systems that don&apos;t rely so heavily on visual thinking.</p>
                        <p className="leading-relaxed">The Order of Mastering the System</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Here&apos;s the path we&apos;ll take:</h3>
                        </div>
                        <p className="leading-relaxed">Get Acquainted with Theory: First, you&apos;ll need to familiarize yourself with the theoretical side of memory psychology and the general principles of our system.</p>
                        <p className="leading-relaxed">Master the Techniques: Next comes a more methodical stage where you&apos;ll master individual techniques and build your memorization skill for logically unrelated information (like sequences of words, numbers, and letters).</p>
                        <p className="leading-relaxed">Build Your Support Systems: At the same time, you&apos;ll develop a system of auxiliary supporting images and alpha codes for frequently encountered elements (numbers, months, days of the week, etc.). You&apos;ll also learn the specifics of memorizing different types of information, like phone numbers or foreign words.</p>
                        <p className="leading-relaxed">Practice in Daily Life: During these stages, you should use your free time to practice the techniques everywhere: on the street, while shopping, at work, or at school.</p>
                        <p className="leading-relaxed">Specialize: The next stage is where you can choose a type of information you want to focus on and tailor your training around it.</p>
                        <p className="leading-relaxed">Implementation: The final stage is applying NFS to remember complex information, like a book summary or the key concepts from a lecture. This is where NFS starts to connect with other fields of psychology.</p>
                        <p className="leading-relaxed">The memory mechanisms you&apos;ll learn are universal. They&apos;ll not only give you an understanding of memorization but also expand into other areas like applied psychology, hypnosis, and even help you understand some parapsychological phenomena.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">So, What Exactly IS The NeuroFlow System?</h3>
                        </div>
                        <p className="leading-relaxed">NFS is based on mnemonics, which simply means &quot;a memorization technique.&quot; The word comes from the Greek &quot;mnemonikon,&quot; the art of memorization, traditionally traced back to the Greek poet Simonides of Ceos in the 6th century B.C., who is credited with originating the method of loci. The art was named after Mnemosyne, the Greek goddess of memory.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Modern encyclopedias define mnemonics in a few ways, but here's a definition that truly reflects what NFS is all about:</h3>
                        </div>
                        <p className="leading-relaxed">Mnemonics is a system of &quot;inner writing&quot; that allows you to consecutively record information into your brain by transforming it into a combination of visual images.</p>
                        <p className="leading-relaxed">NFS uses your brain&apos;s natural memory mechanisms, giving you full control over the processes of memorization, storage, and retrieval.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Originally, mnemonics was part of the art of rhetoric, used to remember long speeches. Modern mnemonics, or NFS, has evolved significantly. It allows you to memorize not just the sequence of a text, but also any precise information that&apos;s usually considered impossible to remember, such as:</h3>
                        </div>
                        <p className="leading-relaxed">Lists of phone numbers</p>
                        <p className="leading-relaxed">Chronological tables</p>
                        <p className="leading-relaxed">Questionnaire data</p>
                        <p className="leading-relaxed">Complex study texts filled with terminology and numbers</p>
                        <p className="leading-relaxed">Mastering NFS is like learning any instrument-based skill, such as shorthand. To develop the skill, you need to do the exercises. It&apos;s impossible to master NFS without practice. Once the skill is formed, you have a powerful tool at your disposal. The quality of memorization can be compared to copying files on a computer. The memorized data can be reproduced in direct, reverse, or random order.</p>
                        <p className="leading-relaxed">The duration of information storage is also completely under your control. You can memorize data for just an hour or save it for a lifetime. You can even purposefully erase old data by memorizing new information over it.</p>
                        <p className="leading-relaxed">In the past, psychologists compared human memory to technical devices. Now, it&apos;s the other way around. Computer creators often find new ideas in neurophysiology, leading to more and more intelligent machines.</p>
                        <p className="leading-relaxed">We&apos;re living in an age of information overload but our brain&apos;s capacity to absorb all this information has remained the same. There&apos;s a growing gap between technology and our ability to keep up.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">NFS will dramatically increase your ability to learn new subjects and keep pace with technological progress. So, what is NFS?</h3>
                        </div>
                        <p className="leading-relaxed">It&apos;s the ability to accumulate large amounts of precise information in your brain.</p>
                        <p className="leading-relaxed">It&apos;s conserving time because the memorization process is fully controlled.</p>
                        <p className="leading-relaxed">It&apos;s storing data reliably so you never have to re-learn what you&apos;ve already memorized.</p>
                        <p className="leading-relaxed">It&apos;s an intense training for your attention and thinking.</p>
                        <p className="leading-relaxed">It&apos;s a real chance to master several trades and become a professional in your field.</p>
                        <p className="leading-relaxed">It gives you the ability to use information whenever you need it, because it&apos;s always in your head.</p>
                        <p className="leading-relaxed">It&apos;s a form of advanced gymnastics for your brain. Just like muscles, the brain needs to be trained, or it will atrophy. As Sherlock Holmes said, &quot;The most perfect mind in the world rusts when it has nothing to do.&quot;</p>
                        <p className="leading-relaxed">A Look Inside an NFS User&apos;s Head</p>
                        <p className="leading-relaxed">To give you an idea of what to expect from this art of memory, let me describe what&apos;s happening inside the brain of someone who has mastered these skills.</p>
                        <p className="leading-relaxed">Imagine you have a reference material in front of you, filled with reference data, tables, difficult text, names, and chronological charts—the kind of stuff most people would say is impossible to memorize. Now, imagine a man standing in front of you who claims he can recite the entire reference material, word for word, without a single mistake.</p>
                        <p className="leading-relaxed">And then he does it. A trained NFS user can recite the content perfectly, right down to the last decimal point. Your first thought might be that he spent years memorizing it. When he recites the contents in reverse order, you might start thinking he has a &quot;photographic memory,&quot; picturing the literal pages in his mind.</p>
                        <p className="leading-relaxed">But when you write down 200 random numbers and he memorizes them in 5-10 minutes, then recalls them forwards, backward, and by columns, you know you&apos;re witnessing something phenomenal.</p>
                        <p className="leading-relaxed">So what&apos;s really going on in his head? He&apos;s not seeing pages of text. It&apos;s much simpler.</p>
                        <p className="leading-relaxed">He might start by picturing a radio in his imagination. He&apos;s not &quot;reading&quot; anything off of it; this is just an auxiliary, or &quot;support,&quot; image. He focuses on its parts: the strap, antenna, speaker, tuning scale, and handle.</p>
                        <p className="leading-relaxed">Then, he mentally zooms in on the strap. A new image appears: a bus. On the bus, he sees a series of other images: a timetable on the headlight, a Napoleon hat on the window, a set of colors on the steering wheel, a dumbbell on the seat, and a book on the first-aid kit. As he &quot;reads&quot; these images, he says aloud: &quot;The timetable for Monday is mathematics, history, drawing, physical training, and literature.&quot;</p>
                        <p className="leading-relaxed">Next, his attention shifts to the radio&apos;s speaker. He sees a lemur with a tin in its mouth, blue celery, incense, and an elixir. He says: &quot;In 1398, Timur invaded India and occupied Delhi.&quot; (The images are codes for the date and names).</p>
                        <p className="leading-relaxed">On the tuning scale, he sees a dumbbell on a draw-bridge. He says: &quot;St. Petersburg was founded in 1703.&quot;</p>
                        <p className="leading-relaxed">On the tuning handle, he sees a scale, the American flag, and a salad. He recalls: &quot;1787 - The year of the adoption of the US constitution.&quot;</p>
                        <p className="leading-relaxed">To recall the information in order, he simply moves his attention from left to right across his initial support image (the radio). To recall it in reverse, he moves from right to left. It's like clicking through photos on a computer.</p>
                        <p className="leading-relaxed">Phone numbers look just as peculiar. For example, to remember the phone number for the &quot;Ward&quot; movie theatre, 339-26-00, an NFS user might recall a &quot;tank&quot; (code for Ward) with a &quot;bobcat,&quot; &quot;tape,&quot; and two &quot;urns&quot; (alpha codes for the numbers).</p>
                        <p className="leading-relaxed">You might be asking, &quot;Why all these absurdities? Can&apos;t you just remember the numbers?&quot; The truth is, you can&apos;t. The brain doesn&apos;t remember purely numerical combinations well. If you don&apos;t believe it, try memorizing a list of 100 random digits in a reasonable amount of time.</p>
                        <p className="leading-relaxed">Encoding information into visual images is a necessity. The brain works with images. You&apos;re already used to encoding sounds into letters. An NFS user just gets used to encoding information into combinations of simple visual images.</p>
                        <p className="leading-relaxed">So, when memorizing, an NFS user encodes information into visual images and connects them. It&apos;s like directly recording information into the brain, but with images as the language. During recall, the user simply reproduces the combination of visual images and &quot;reads&quot; them like a book.</p>
                        <p className="leading-relaxed">This system allows you to do some amazing things. If you memorize 200 phone numbers, you can easily recall them forwards and backward. You can instantly recall a name by its number, or a number by its name. You could even answer the question, &quot;Which phone numbers have &apos;25&apos; in them?&quot; Your memory would instantly output all the relevant information, thanks to the holographic principles of how the brain works.</p>
                        <p className="leading-relaxed">So, an NFS user&apos;s head is filled with a huge library of visual images. Some are support images to help find the right information, while others encode the precise data. Will all these images overload your memory? No. A combination of images only exists in your brain when you are actively remembering it. The images appear only when they are reproduced. People who worry about memory overload are mistaken. The brain doesn&apos;t actually store numbers, images, and words in the way we think it does. It&apos;s a paradox, but it&apos;s quite simple, as you&apos;re about to find out.</p>
                      </motion.div>
                    )}

                    {activeTab === 'part2' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="mb-8">
                          <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                              <Target className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Chapter 2: The Mechanisms of Your Memory</h2>
                          </div>
                        </div>
                        <p className="leading-relaxed">Memory: A Domain of Paradoxes</p>
                        <p className="leading-relaxed">The principles of memory are actually very simple. The main reason for misunderstanding is that we don&apos;t grasp what &quot;information&quot; really is to our brain. I&apos;ve looked through countless books on psychology and neurophysiology, and no one has ever managed to physically locate information in the brain. No one can clearly explain how or where it&apos;s stored.</p>
                        <p className="leading-relaxed">Following simple logic, I came to a startling conclusion: if no one can find the storage area, then information simply isn&apos;t stored in the brain!</p>
                        <p className="leading-relaxed">This is the central secret of memory. Your brain doesn&apos;t memorize what we typically call &quot;information.&quot; It memorizes something else entirely—something we usually fail to notice.</p>
                        <p className="leading-relaxed">Let&apos;s break down the different types of information to understand this better.</p>
                        <p className="leading-relaxed">Information Your Brain Creates</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">There&apos;s information that is a result of your brain&apos;s activity. This information is created by your brain and doesn&apos;t exist in nature without humans. What is this?</h3>
                        </div>
                        <p className="leading-relaxed">Words: Your brain creates words, which you can then write down, put in books, or save in files.</p>
                        <p className="leading-relaxed">Images: Your brain can create images, which you can draw or paint.</p>
                        <p className="leading-relaxed">Music: Some brains can create music, which can be written down as notation or recorded.</p>
                        <p className="leading-relaxed">All the information you learn in books—texts, dates, formulas—is the result of many brains working together. This type of information is not fixed in your brain. It doesn&apos;t exist there in the form of words, images, or electrical impulses.</p>
                        <p className="leading-relaxed">Information from the World Around You</p>
                        <p className="leading-relaxed">Another type of information comes from the objects in the world around us. These objects radiate physical and chemical signals that affect our brain through our senses (eyes, ears, etc.). This kind of information isn&apos;t memorized by the brain either. When you look at an object, you are reflecting it, but the object itself is not being stored in your brain.</p>
                        <p className="leading-relaxed">I know this sounds completely paradoxical. You can close your eyes and remember countless images! My statements seem to contradict your direct experience. That&apos;s why this is a domain of paradoxes. My goal here is to spark a revolution in your thinking. To truly grasp memory and the NeuroFlow System, you need to break through this psychological barrier of misunderstanding. Don&apos;t jump to conclusions just yet; keep reading.</p>
                        <p className="leading-relaxed">Connections, Connections, and Nothing but Connections</p>
                        <p className="leading-relaxed">There&apos;s a third type of information that people usually forget about. When ancient thinkers said that information exists everywhere, always, and about everything, they weren&apos;t talking about words, images, or phone numbers.</p>
                        <p className="leading-relaxed">What they meant by &quot;information&quot; was, in fact, CONNECTIONS.</p>
                        <p className="leading-relaxed">The third type of information is the connections between objects, phenomena, and events in the world. This kind of information truly does exist everywhere. Leaves grow on branches. The sun is in the sky. Fish swim in the sea. When there&apos;s lightning, thunder follows.</p>
                        <p className="leading-relaxed">The speech construction &quot;if... then...&quot; perfectly reflects this type of information. &quot;If branch, then leaves.&quot; &quot;If sugar, then sweet.&quot; &quot;If fire, then smoke.&quot;</p>
                        <p className="leading-relaxed">This is incredibly important because your brain memorizes only this particular type of information. Your brain memorizes connections. When you see a vase with a rose in it on a table, your brain remembers the connection between &quot;vase,&quot; &quot;rose,&quot; and &quot;table.&quot; It doesn&apos;t memorize the images themselves.</p>
                        <p className="leading-relaxed">So where do our memories of words and images come from? They are generated by the brain based on these connections.</p>
                        <p className="leading-relaxed">Think about a simple reflex. Why do you pull your hand away from a hot kettle? It&apos;s a CONNECTION between the heat stimulus and the automatic reaction. Image reproduction works the same way. When you see a vase, it acts as a stimulus on your eyes, a connection is triggered, and your brain outputs the images of the &quot;rose&quot; and the &quot;table.&quot; When you hear the word &quot;cat,&quot; it acts as a stimulus on your ears, a connection is triggered, and you see a cat in your mind.</p>
                        <p className="leading-relaxed">The brain is not an information warehouse; it is an information generator.</p>
                        <p className="leading-relaxed">Trying to find images, words, or phone numbers in your brain is like trying to find electricity inside a generator. It&apos;s not there. The generator creates electricity. Your brain generates information.</p>
                        <p className="leading-relaxed">For a generator to create electricity, it needs to be rotated. For your brain to generate images and words, it needs to receive signals (stimuli). These stimuli activate the previously created connections, and the brain then generates the information: images, words, or movements. The fundamental principle of human memory is &quot;Stimulus-Reaction.&quot;</p>
                        <p className="leading-relaxed">From this, you can see that trying to memorize a phone number in its raw form is a senseless task. The brain isn&apos;t built to do that. You need to learn to memorize the connections that exist within the phone number. Using these connections, your brain will then generate the number when you need it.</p>
                        <p className="leading-relaxed">So, the key takeaway is that your brain only fixes connections. If there is no incoming stimulus, your brain will not generate information, and recall is impossible. You won&apos;t pull your hand away unless you touch something hot. You won&apos;t sneeze unless dust gets in your nose.</p>
                        <p className="leading-relaxed">This also helps explain memory loss. The signals coming from your own body have a very strong effect on your memory connections. If your body&apos;s sensitivity changes drastically—for example, from drinking too much alcohol—the stimuli your brain receives are different. When you sober up, you can&apos;t get those same stimuli back, so the connections created under the influence can&apos;t react. The result is amnesia. To remember, you&apos;d have to get your body back into the same state.</p>
                        <p className="leading-relaxed">Understanding that the brain memorizes nothing but connections is the key to proper memorization techniques and also explains many mysteries of the mind, from memory loss to personality changes.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Here's a simple table to summarize:</h3>
                        </div>
                        <p className="leading-relaxed">Information Type	Brain&apos;s Action</p>
                        <p className="leading-relaxed">Information created by the brain (words, dates, numbers)	Does not remember, generates</p>
                        <p className="leading-relaxed">Objects from the surrounding world (images)	Does not remember, generates</p>
                        <p className="leading-relaxed">Connections between events and phenomena	Remembers in two ways</p>
                        <p className="leading-relaxed">The Essentials</p>
                        <p className="leading-relaxed">The brain can only remember connections.</p>
                        <p className="leading-relaxed">The process of creating connections is &quot;memory&quot;.</p>
                        <p className="leading-relaxed">The brain is an information generator. The generation process (recall) happens when a stimulus activates a fixed connection.</p>
                        <p className="leading-relaxed">Without a stimulus, the brain cannot generate information. Sensory deprivation leads to a breakdown of brain activity.</p>
                        <p className="leading-relaxed">The Brain&apos;s Reaction to Different Types of Information</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">So, we&apos;ve established that the brain only truly &quot;remembers&quot; connections. But we still have to deal with other types of information in our daily lives, like real objects, texts, and phone numbers. How does the brain handle them?</h3>
                        </div>
                        <p className="leading-relaxed">Images, Text, and &quot;Sign&quot; Information</p>
                        <p className="leading-relaxed">First, let&apos;s look at how the brain manages to reproduce real objects when it doesn&apos;t actually store images of them. Nature has a clever trick for this. Every existing object has its own inner connections. Our brain is designed to perceive and memorize these connections. This is why we have multiple senses.</p>
                        <p className="leading-relaxed">When you experience an apple, your visual system perceives its shape, your auditory system perceives the crunch when you bite it, your olfactory system perceives its smell, and your tactile system perceives its texture. The brain breaks down the single object into these different sensory inputs and then automatically creates natural connections between them. None of the features are memorized separately; only the connections are remembered.</p>
                        <p className="leading-relaxed">Later, if your nose just catches the smell of an apple, that stimulus activates the previously created connections, and your brain generates the full, integrated image of the apple in your mind. This is how we are able to RECOGNIZE objects from only partial information. These connections, based on different senses, are called hetero-modal connections.</p>
                        <p className="leading-relaxed">But what about when you just see an object? Even then, your visual system is breaking the image down into its component parts (contours, shapes, details) and creating connections between them. These are called mono-modal connections. Both hetero-modal and mono-modal connections are created by the brain automatically and effortlessly.</p>
                        <p className="leading-relaxed">Next, we have textual or speech information. Understanding a text happens because your brain has already formed reflex connections between words and their corresponding visual images. When you read the phrase, &quot;A dragonfly is sitting on an apple,&quot; your imagination automatically generates the visual images for &quot;dragonfly&quot; and &quot;apple&quot; and arranges them. If you hear a phrase with words you have no connections for, you won&apos;t see anything, and you won&apos;t understand. For example: &quot;Anatawa gakusei des ka?&quot;</p>
                        <p className="leading-relaxed">Textual information is harder to memorize than pure images because the images generated by words are not as vivid, and not every word creates an image. When you summarize a text you&apos;ve read, you are essentially retelling a story based on the pictures that appeared in your imagination.</p>
                        <p className="leading-relaxed">Finally, there&apos;s a third type of information that is fundamentally different, which we call PRECISE (or SIGN) INFORMATION. This is any information that does not create a visual image when perceived.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">What is this information?</h3>
                        </div>
                        <p className="leading-relaxed">Phone numbers</p>
                        <p className="leading-relaxed">Historical dates</p>
                        <p className="leading-relaxed">Names and terms</p>
                        <p className="leading-relaxed">Formulas and constant values</p>
                        <p className="leading-relaxed">Long rows of random numbers or syllables</p>
                        <p className="leading-relaxed">Addresses</p>
                        <p className="leading-relaxed">Basically, most of what we call &quot;educational&quot; information falls into this category. The human brain is physiologically incapable of memorizing this kind of information in its raw form. If it could, students wouldn&apos;t need cheat sheets, and you wouldn&apos;t need a phone directory.</p>
                        <p className="leading-relaxed">The reason is simple: when you perceive a string of numbers like 2647596850..., no image appears in your imagination. Therefore, the brain cannot create connections, and memorization is fundamentally impossible.</p>
                        <p className="leading-relaxed">Precise information also cannot be reproduced &quot;approximately.&quot; You can&apos;t remember a phone number or a formula &quot;sort of.&quot; It needs to be exact, and NFS is designed specifically to help you do just that.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Here&apos;s a summary of the brain&apos;s reaction:</h3>
                        </div>
                        <p className="leading-relaxed">Information Type	The Brain&apos;s Reaction</p>
                        <p className="leading-relaxed">Visual Information	Connections are fixed automatically. Well memorized.</p>
                        <p className="leading-relaxed">Textual (Speech) Info	Easily memorized. Only a portion of words are transformed into images.</p>
                        <p className="leading-relaxed">Precise (Sign) Information	Never transformed into images. Memorization is impossible without training.</p>
                        <p className="leading-relaxed">Memory vs. Memorization</p>
                        <p className="leading-relaxed">The concept of &quot;Memory&quot; is different from &quot;Memorization.&quot;</p>
                        <p className="leading-relaxed">Memory is a core psychic process responsible for fixing connections between signals that occur at the same time. Everything that enters your brain at one moment gets connected.</p>
                        <p className="leading-relaxed">Memorization is the complex process of accumulating a system of connections in your brain, which allows you to reproduce the information you need. It involves all the psychic processes: memory, attention, thinking, sensation, and representation.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Psychologists distinguish three types of memorization:</h3>
                        </div>
                        <p className="leading-relaxed">Unintentional Memorization: Your brain automatically fixes connections between things you perceive, like the layout of your house. You don&apos;t have to try.</p>
                        <p className="leading-relaxed">Intentional Memorization: This is when you try to memorize something, like a poem. It involves a control stage where you check if you&apos;ve learned it. However, this process is often done &quot;blindly,&quot; without understanding the mechanisms.</p>
                        <p className="leading-relaxed">Over-Intentional Memorization (Meta-memory): This is what NFS is all about. It&apos;s when you can look at a list of 50 phone numbers and say, &quot;I&apos;ll have that memorized in 30 minutes.&quot; It requires a full understanding of memory mechanisms and the intentional use of special techniques. The entire process is fully controlled.</p>
                        <p className="leading-relaxed">For most people, their ability is at the intentional level. The over-intentional level is only possible through special training, like the NeuroFlow System. And it&apos;s important to know that the ability to remember depends not just on memory, but primarily on THINKING and ATTENTION.</p>
                        <p className="leading-relaxed">The System of Psychical Processes</p>
                        <p className="leading-relaxed">Let&apos;s briefly look at the key psychical processes and how they impact memorization.</p>
                        <p className="leading-relaxed">The &quot;Memory&quot; Process: This is simply the brain&apos;s ability to fix connections. If you can remember your own name, your &quot;Memory&quot; process is likely working just fine. Problems with memorization are usually caused by a disorder in one of the other processes.</p>
                        <p className="leading-relaxed">The &quot;Attention&quot; Process: Attention acts as a filter for incoming information. If your attention is unstable, you can&apos;t concentrate, and therefore can&apos;t memorize. Attention is like a muscle; if you don&apos;t have a pathological disorder, it can be easily trained. Training your attention is training your will.</p>
                        <p className="leading-relaxed">The &quot;Representation&quot; Process: This process guarantees that you can recognize things even when they look different. It&apos;s why you can recognize the letter &quot;A&quot; in thousands of different fonts. It creates a generalized visual image containing the most typical features of a group of similar objects. When you recall visual images, you are recalling these &quot;representations.&quot;</p>
                        <p className="leading-relaxed">The &quot;Sensation&quot; Process: This is the process of transforming external stimuli (sights, sounds, smells) into electrical impulses. Everything you perceive is encoded into these impulses. There is nothing else in the brain.</p>
                        <p className="leading-relaxed">The &quot;Thinking&quot; Process: Thinking is the intentional operation of visual images in your imagination. It can be direct (manipulating images without an inner voice) or mediated (using inner speech to guide the images). Direct thinking is much faster and more efficient. The entire NFS system is based on visual thinking. It&apos;s with these mental operations that you will control memorization.</p>
                        <p className="leading-relaxed">Intellect: Intellect is the collection of thinking algorithms, or &quot;programs,&quot; that are aimed at solving specific tasks. You can&apos;t develop your intellect &quot;in general.&quot; If you learn to solve crossword puzzles, you just get better at solving crossword puzzles. The more programs you install in your brain, the more powerful your intellect becomes. And this depends directly on memory. Having a strong memorization skill is the essential precondition for enhancing your intellect.</p>
                        <p className="leading-relaxed">Imagination: This is the process of modeling the past, present, and future by combining the &quot;Representation&quot; and &quot;Thinking&quot; processes. It&apos;s your ability to take a generalized image (like a cup) and modify it in your mind (make it red, blue, add handles, fill it with tea).</p>
                        <p className="leading-relaxed">The Sense of Memorization</p>
                        <p className="leading-relaxed">Imagine a teacher telling students: &quot;Kids, please remember the word &apos;green&apos;.&quot; Or a history teacher saying: &quot;Remember these dates: 863, 1054, and 1302.&quot;</p>
                        <p className="leading-relaxed">Something is missing. There&apos;s no sense in these exercises.</p>
                        <p className="leading-relaxed">Memorization of a single-element message is senseless.</p>
                        <p className="leading-relaxed">Sense (a CONNECTION) only appears when there&apos;s a second element. &quot;You can cross the street when the light is green.&quot; It only makes sense to memorize the date 1302 if you link it to an event: &quot;1302 was the year of the General States summit in France.&quot;</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">This is for two reasons:</h3>
                        </div>
                        <p className="leading-relaxed">Your brain only remembers connections. To create a connection, you need at least two elements.</p>
                        <p className="leading-relaxed">The whole point of memorization is in the connection itself. It&apos;s not useful to remember the word &quot;Police&quot;; it&apos;s useful to remember the connection between &quot;Police&quot; and their phone number.</p>
                        <p className="leading-relaxed">Unfortunately, the brain will fix any connection you give it—whether it&apos;s true or false. &quot;If you throw snow in a fire, it will turn into ice&quot; is a false connection. These false connections make our thinking and behavior inefficient. So, before you memorize information, make sure the connections are true. Otherwise, you turn your brain into a landfill of erroneous reaction programs.</p>
                        <p className="leading-relaxed">The information you memorize is a combination of interrelated elements. The sense of memorization is in remembering the connections between these elements.</p>
                        <p className="leading-relaxed">Electric Memory</p>
                        <p className="leading-relaxed">NFS distinguishes two ways the brain fixes connections, and therefore two types of memory: electric and reflex.</p>
                        <p className="leading-relaxed">Electric memory is the process of fast connection fixation. It&apos;s called &quot;electric&quot; because there is no tangible, physical carrier for this connection. It&apos;s stored in the brain as the coordinated electrical activity of a group of nerve cells.</p>
                        <p className="leading-relaxed">Temporary Characteristics of Electric Memory</p>
                        <p className="leading-relaxed">Fixation Time: This can vary from 0.8 seconds per connection (the world record for speed memorization) to 6 seconds (the standard for an NFS student).</p>
                        <p className="leading-relaxed">Storage Time (without repetition): A connection created just once will last for about 40-60 minutes.</p>
                        <p className="leading-relaxed">Storage Time (with repetition): If you repeat the information over 3-4 days, the connection will last for about 1.5 months.</p>
                        <p className="leading-relaxed">Lifetime Storage: If you activate the connections at least once every 6 weeks, you can store them for a lifetime.</p>
                        <p className="leading-relaxed">To understand how this works, we need to touch on a few concepts like holography and resonance.</p>
                        <p className="leading-relaxed">Holography and How Your Brain Sees</p>
                        <p className="leading-relaxed">Holography is the process of breaking down complex oscillations into simple components and then recording them. Think of a piano chord being broken down into individual notes.</p>
                        <p className="leading-relaxed">When you make a hologram of an object, like a key, you&apos;re not recording an image of the key. You&apos;re recording the interference pattern of light waves. The amazing thing is that if you break the hologram into four pieces, each piece will still contain the entire image of the key.</p>
                        <p className="leading-relaxed">Your visual system works in a similar way. It doesn&apos;t just &quot;see&quot; an image. It breaks the image down by its spatial frequencies (the number of changes between light and dark) and sends these components to your brain consecutively. When you see a radio, your brain first receives the rough contours, then the contours of the strap, the speaker, the antenna, and so on, down to the tiniest details. The image is then reassembled in other parts of your brain. The clear, detailed images you&apos;re used to seeing are actually illusions created by your visual system.</p>
                        <p className="leading-relaxed">Your brain also has a feedback mechanism. It can perceive signals not just from your eyes, but also from the higher sections of the brain itself. This is your &quot;inner vision.&quot; It&apos;s how you see dreams when your eyes are closed. When you&apos;re awake, the powerful signals from your eyes mostly block this inner channel, which is why the images you imagine are usually vague. If you want to learn to imagine bright, vivid images, you need to practice imagining things in as much detail as possible.</p>
                        <p className="leading-relaxed">This feedback mechanism is essential for creating connections in your electric memory.</p>
                        <p className="leading-relaxed">Resonance and Connection Fixation</p>
                        <p className="leading-relaxed">Resonance is when one vibrating object causes another identical object to vibrate. If you have two identical tuning forks and you strike one, the other will start to sound as well.</p>
                        <p className="leading-relaxed">This is the key to how electric memory works. Let&apos;s imagine three nerve cells that are genetically tuned to react to three simple shapes: a triangle, a square, and a circle.</p>
                        <p className="leading-relaxed">Stimulus: When your eye perceives a complex image made of these three shapes, all three corresponding nerve cells are activated at the same time.</p>
                        <p className="leading-relaxed">Synchronization (Memorization): Through the feedback channel, the different frequencies of these simultaneously working cells mix together and synchronize. The frequencies in each cell become identical. That&apos;s it. Memorization is the synchronization of the frequencies of simultaneously working nerve cells. The images themselves are not memorized.</p>
                        <p className="leading-relaxed">Resonance (Recall): Later, if just the triangle image enters your visual system, it activates the &quot;triangle&quot; nerve cell. Because its frequency is now synchronized with the other two, it causes them to activate as well due to resonance. Suddenly, the images of the square and circle also appear in your imagination. It will feel like you&apos;ve &quot;remembered&quot; the whole image. Recall is the generation of images due to frequency resonance.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">From this, we can conclude:</h3>
                        </div>
                        <p className="leading-relaxed">Visual images are not stored in the brain; they are generated.</p>
                        <p className="leading-relaxed">For memorization to happen, several stimuli must be present at the same time.</p>
                        <p className="leading-relaxed">Information (connections) is stored as the harmonized electrical activity of a group of nerve cells.</p>
                        <p className="leading-relaxed">Recall is only possible if there is an incoming stimulus.</p>
                        <p className="leading-relaxed">Reflex Memory</p>
                        <p className="leading-relaxed">In addition to electric memory within each analytical system, there are also reflex connections created between different analytical systems (e.g., between the visual analyzer and the speech analyzer).</p>
                        <p className="leading-relaxed">Temporary Characteristics of Reflex Connections</p>
                        <p className="leading-relaxed">A reflex connection is formed in about 3-4 days.</p>
                        <p className="leading-relaxed">Once stored, it lasts for a lifetime.</p>
                        <p className="leading-relaxed">It works automatically without any willful effort to remember.</p>
                        <p className="leading-relaxed">In NFS, we use reflex connections to memorize foreign words, signs of a new language, and alpha codes. Any other information, like phone numbers, is memorized using electric memory and is recalled as a combination of visual images that then have to be decoded back into numbers and words.</p>
                        <p className="leading-relaxed">To create a reflex connection, nerve cells have to work intensively together for a period of time, allowing them to physically grow towards each other.</p>
                        <p className="leading-relaxed">When you hear the word &quot;phone,&quot; your imagination instantly provides an image of a phone. This is a conditioned reflex formed over your lifetime. If you hear words that have no connection to a visual image in your brain (e.g., inu, mise, teiburu), you won&apos;t understand them.</p>
                        <p className="leading-relaxed">Differences Between Electric and Reflex Connections</p>
                        <p className="leading-relaxed">Electric Connection	Reflex Connection</p>
                        <p className="leading-relaxed">Creation Time	Very fast (seconds)	Slow (days)</p>
                        <p className="leading-relaxed">Direction	Two-way (either image can trigger the other)	One-way (stimulus triggers reaction, not vice-versa)</p>
                        <p className="leading-relaxed">Location	Within a single analytical system (e.g., visual)	Between different analytical systems</p>
                        <p className="leading-relaxed">Flexibility	Very flexible; can be easily erased or altered	Unchanged and permanent</p>
                        <p className="leading-relaxed">Reproductive Imagination</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">This is the process of transforming words you hear or read into visual images, and then spatially organizing those images in your imagination. Your brain has two parallel channels for this:</h3>
                        </div>
                        <p className="leading-relaxed">A channel for reflexively transforming nouns into visual images (e.g., &quot;table&quot; → image of a table).</p>
                        <p className="leading-relaxed">A &quot;spatial operator&quot; channel for verbs, adjectives, prepositions, etc., which tells your imagination how to arrange and modify the images (e.g., &quot;a cup is ON a table,&quot; &quot;BLACK cat&quot;).</p>
                        <p className="leading-relaxed">When you hear a sentence, and both channels are working, you get a spatially organized picture in your mind, and you have a complete SENSE of what was said. This is how you understand language. If one or both channels are blocked (e.g., by unfamiliar words or confusing grammar), you won&apos;t understand.</p>
                        <p className="leading-relaxed">GMS training is a powerful tool for developing your visual thinking, which is the foundation of UNDERSTANDING. If a person reads a book and no images appear in their imagination, they are not understanding the text. As Albert Einstein said, words are not the primary mechanism of thought; &quot;more or less clear images that one can reproduce and combine&quot; are the true elements.</p>
                      </motion.div>
                    )}

                    {activeTab === 'part3' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="mb-8">
                          <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                              <Target className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Chapter 3: The Basic Concepts of NFS</h2>
                          </div>
                        </div>
                        <p className="leading-relaxed">From the Whole to the Parts</p>
                        <p className="leading-relaxed">Everything is made of parts. Words are made of letters. Music is made from just seven notes. All numbers are made from ten digits. By combining a limited set of simple elements, you can create an endless diversity of new information.</p>
                        <p className="leading-relaxed">INFORMATION is a COMBINATION OF PRIMARY ELEMENTS.</p>
                        <p className="leading-relaxed">To learn to memorize complex data, you must first learn to memorize the simplest elements it's made of. You can't memorize a phone number if you don't know how to memorize individual digits. The main principle of NFS is that memorization goes from the whole to the separate parts. First, you learn to encode and connect the simplest elements—two and three-digit numbers, syllables, names, etc.—into visual images. Only then can you build them up into complex information.</p>
                        <p className="leading-relaxed">Natural vs. Artificial Associations</p>
                        <p className="leading-relaxed">Natural Associations</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">These are connections that already exist between objects you perceive. Because they already exist, your brain memorizes them automatically. We use these in several techniques:</h3>
                        </div>
                        <p className="leading-relaxed">The Memory Palace Method: Using objects in a familiar room or route as a pre-memorized sequence of &quot;pegs&quot; to hang new information on.</p>
                        <p className="leading-relaxed">The Free Association Method: Using stable, natural connections between objects (e.g., a cup is connected to a teaspoon; a monitor is connected to a keyboard).</p>
                        <p className="leading-relaxed">The Method of Singling Out Parts of Objects: Using the fact that the brain automatically fixes the connections between the parts of a single object (e.g., a radio consists of a body, antenna, speaker, etc.).</p>
                        <p className="leading-relaxed">The Method of Finding a Distinctive Feature: Consciously using the natural association mechanism, especially for memorizing faces. You pick a distinctive feature (e.g., an unusual earring), and your brain automatically connects it to the person&apos;s face.</p>
                        <p className="leading-relaxed">Natural associations DO NOT NEED TO BE MEMORIZED. They are already in your brain. The goal of these techniques is to organize these existing connections into a system of support images that you can use to memorize other things.</p>
                        <p className="leading-relaxed">Artificial Associations</p>
                        <p className="leading-relaxed">An artificial association is an artificial connection that you create intentionally. In NFS, this almost always means a connection between visual images. You do this by performing the &quot;Connection of images&quot; mental operation. When you connect two images in your imagination, you are essentially &quot;tricking&quot; your brain. You are imitating the natural process of perceiving two connected objects, and your brain records the connection just the same.</p>
                        <p className="leading-relaxed">The concept of an &quot;artificial association&quot; is the key concept in NFS. In most books on memory, you&apos;ll read about &quot;logical&quot; vs. &quot;illogical&quot; connections or the importance of emotion. Forget about all that. For your brain, the only thing that matters is the CONNECTION. If there&apos;s a connection, it gets fixed. If there&apos;s no connection, there&apos;s nothing to memorize. Distractions like trying to make something &quot;emotional&quot; will only slow you down.</p>
                        <p className="leading-relaxed">The Memorization Skill</p>
                        <p className="leading-relaxed">When we talk about the &quot;memorization skill,&quot; we&apos;re talking about over-intentional memorization—the skill of memorizing precise, &quot;sign&quot; information that the brain doesn&apos;t handle automatically. This is an active process that requires concentration and energy. It&apos;s work.</p>
                        <p className="leading-relaxed">The memorization skill is the automation of the mental operations that lead to memorization. When the skill is undeveloped, the process is slow and full of errors. As you develop the skill, it becomes fast, efficient, and even satisfying, just like learning to type on a keyboard.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">The memorization skill includes several components:</h3>
                        </div>
                        <p className="leading-relaxed">Having alpha codes ready in your brain.</p>
                        <p className="leading-relaxed">The ability to quickly encode data into associations.</p>
                        <p className="leading-relaxed">The ability to quickly connect images in your imagination.</p>
                        <p className="leading-relaxed">High stability of attention.</p>
                        <p className="leading-relaxed">The ability to repeat large amounts of data to fix it in memory.</p>
                        <p className="leading-relaxed">Having a system of support images ready for use.</p>
                        <p className="leading-relaxed">Controlling and Measuring Your Skill</p>
                        <p className="leading-relaxed">The quality of your memorization skill can be measured with high precision using the &quot;Skills Test&quot; program in the Tools section. This tool allows us to move away from vague philosophical ideas about memory and into the realm of a precise discipline. It tests your memorization volume, reliability, and speed, and gives you an index of your skill&apos;s improvement compared to the norm.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">The program has three modes:</h3>
                        </div>
                        <p className="leading-relaxed">Introductory Test: A standardized test (20 two-digit numbers at 6 seconds each) to determine your baseline skill.</p>
                        <p className="leading-relaxed">Training: A flexible mode where you can manually control the pace and volume to practice different techniques.</p>
                        <p className="leading-relaxed">Exam: A strict test mode where you choose the volume, and the program grades you based on your speed and accuracy compared to established standards.</p>
                        <p className="leading-relaxed">The &quot;norm&quot; is defined as the ability of an untrained person to memorize about 5 numbers out of 20. A student who has completed the NFS course can be expected to achieve a score of &quot;4,&quot; which requires memorizing a minimum of 143 numbers in one go at the standard speed. Reaching the &quot;Master&quot; level means memorizing at least 285 numbers.</p>
                        <p className="leading-relaxed">We also have ways to check the recognition speed for things that need to be at the reflex level, like alpha codes. The goal is to get your recognition time down to around 0.35 seconds per image, with highly trained users reaching 0.14 seconds.</p>
                        <p className="leading-relaxed">In NFS, every piece of information you want to memorize is encoded into the brain&apos;s native language: visual images. The brain simply cannot memorize numbers or other sign information unless they are first translated into images. These images are just a tool, like a wrench for a plumber or the binary system for a programmer.</p>
                        <p className="leading-relaxed">For the connections between images to be remembered well, the images themselves have to be comfortable to memorize and meet certain requirements.</p>
                        <p className="leading-relaxed">How Your Visual Images Should NOT Be</p>
                        <p className="leading-relaxed">Too simple: Geometric shapes like a triangle or a square are not good for memorization.</p>
                        <p className="leading-relaxed">Flat: Images should not be plain, like they&apos;re drawn on paper.</p>
                        <p className="leading-relaxed">Too complex: An image of a &quot;street&quot; or a &quot;forest&quot; contains too many other images inside it and is not suitable.</p>
                        <p className="leading-relaxed">How Your Visual Images SHOULD Be</p>
                        <p className="leading-relaxed">LARGE: All images should be imagined as roughly the same large size, regardless of their real-world size. An ant should be as big as an airplane.</p>
                        <p className="leading-relaxed">VOLUMETRIC: They should be three-dimensional, like a hologram, so you can mentally rotate them.</p>
                        <p className="leading-relaxed">IN COLOR: Try to imagine colors as vividly as possible.</p>
                        <p className="leading-relaxed">DETAILED: When you imagine a telephone, you should mentally examine its parts: the antenna, display, buttons, etc.</p>
                        <p className="leading-relaxed">Images that are perfect for memorization are concrete objects that you could hold in your hands, like a pencil, a book, or a mouse.</p>
                        <p className="leading-relaxed">The Mental Operations You&apos;ll Use</p>
                        <p className="leading-relaxed">The &quot;On&quot; Switch for Memory</p>
                        <p className="leading-relaxed">The main mental operation in NFS is the &quot;Connection of images.&quot; This is the &quot;on&quot; switch for your memory process. Every time you connect two images in your imagination, you are intentionally directing your brain to remember that connection. Remember the rule: at any given moment, you can only connect TWO images in your imagination.</p>
                        <p className="leading-relaxed">Other Mental Operations</p>
                        <p className="leading-relaxed">All so-called &quot;logical&quot; operations (comparison, analysis, etc.) are based on these simple operations of visual thinking.</p>
                        <p className="leading-relaxed">&quot;Image Enlargement - Minimization&quot;: This is how you zoom in on an image to see its parts or zoom out to see it as a whole.</p>
                        <p className="leading-relaxed">&quot;Image Rotation&quot;: Rotating an image in your mind allows you to examine it from all sides and find more sub-images to use as connection points.</p>
                        <p className="leading-relaxed">&quot;Sub-Image Singling Out&quot;: Deconstructing an image into its component parts (e.g., a tape recorder becomes a knob, a button, a cassette).</p>
                        <p className="leading-relaxed">&quot;Image Modification&quot; & &quot;Image Transformation&quot;: These operations are used to create a variety of different visual images from a single concept to avoid repetition (e.g., a &quot;pencil&quot; can be a simple pencil, a short one, a thick one, one bent into a spiral, etc.).</p>
                        <p className="leading-relaxed">Relative Sizes of Objects</p>
                        <p className="leading-relaxed">When you combine images into an association, they will have different relative sizes. Imagine a cat (a large image). You connect a cube to its ear, a ball to its back, and a bolt to its tail. In this association, the cat is the large image, and the cube, ball, and bolt are medium-sized relative to the cat. If you then zoom in on a tiny claw (making it large in your imagination) and connect it to a cake, the cake becomes a small-sized image relative to the overall cat association.</p>
                        <p className="leading-relaxed">The key is that whenever you are creating the connection between any two images, those two images must both be imagined as large, filling your entire mental screen.</p>
                        <p className="leading-relaxed">Support (Stimulating) Images</p>
                        <p className="leading-relaxed">Support images are additional, pre-memorized images that help you find information in your brain. Think back to the piano analogy. To find the one string you&apos;re looking for, you need a tuning fork with the correct frequency. In the same way, to extract a specific connection from the vast network in your brain, you need to present it with one of the images from that connection.</p>
                        <p className="leading-relaxed">If you have trouble creating support images you can use our image generation tool in the Tools section.</p>
                        <p className="leading-relaxed">If you memorize dozens of phone numbers, each encoded as a visual association, it&apos;s nearly impossible to recall them without some kind of system. Support images provide that system. From a neurophysiological perspective, they are SPATIAL FREQUENCY FILTERS. When you recall a support image, it acts like a tuning fork, causing the associations connected to it to resonate and pop into your awareness.</p>
                        <p className="leading-relaxed">By recalling a sequence of support images, you can make your brain generate information in the exact order it was memorized. Forming a support image system is like formatting a hard drive. If the disk isn&apos;t formatted, you can&apos;t record anything onto it. If your memory doesn&apos;t have a system of support images, you can&apos;t effectively memorize and recall large amounts of sequential information.</p>
                        <p className="leading-relaxed">Two Types of Images</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">In NFS, we divide all visual images into two types:</h3>
                        </div>
                        <p className="leading-relaxed">Support Images: These do not contain any information themselves. They are part of a well-fixed sequence in your memory and serve as the &quot;scaffolding&quot; or &quot;filing system&quot; for the information you want to memorize.</p>
                        <p className="leading-relaxed">Associations: These are the combinations of visual images that actually encode the memorized data (the phone numbers, dates, names, etc.).</p>
                        <p className="leading-relaxed">An association can be recalled on its own if the brain perceives a stimulus from one of its elements (e.g., someone asks you a question about it). However, you still need to connect associations to a support image system. Why? Because new connections are spontaneously erased over time. The support image system allows you to perform a systematic, uniform activation of all your memorized data to FIX it in your brain for the long term.</p>
                        <p className="leading-relaxed">The &quot;Information Message&quot; Concept</p>
                        <p className="leading-relaxed">An information message is a group of primary information elements that have an internal interrelation. The whole point of memorization is to expose and fix these connections. An information message must contain at least two related elements.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Examples of information messages:</h3>
                        </div>
                        <p className="leading-relaxed">The Angel waterfall is in South America; its height is 1054 meters.</p>
                        <p className="leading-relaxed">&quot;Ocean&quot; cinema&apos;s phone number is 337-26-00.</p>
                        <p className="leading-relaxed">John Michael Jackson.</p>
                        <p className="leading-relaxed">The Battle of Crecy took place on August 26, 1346.</p>
                        <p className="leading-relaxed">Any educational text is filled with hundreds of these separate information messages. The more information messages a text contains, the more precisely it can be memorized using NFS.</p>
                        <p className="leading-relaxed">When we memorize an information message, we are connecting the SIGNIFICANT PARTS (the elements in bold above). The main memorization method in NFS for doing this is the creation of an artificial association. One information message is fixed in one association, which can contain from 2 to 6 images.</p>
                        <p className="leading-relaxed">Creating Associations</p>
                        <p className="leading-relaxed">Any information message is fixed in your brain as an association. To create one, you first need to choose an ASSOCIATION BASE. This is a large image that represents the main part of the information message. The other images, which are usually alpha codes for numbers, names, etc., are the ASSOCIATION ELEMENTS. These are medium-sized relative to the base.</p>
                        <p className="leading-relaxed">Let&apos;s say we need to connect four images into an association: a lamp (the base), a cube, ice cream, and a notebook (the elements).</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">You would create THREE SEPARATE CONNECTIONS:</h3>
                        </div>
                        <p className="leading-relaxed">Connect a part of the lamp (e.g., the lampshade) with the first element (the notebook).</p>
                        <p className="leading-relaxed">Connect another part of the lamp (e.g., the flexible neck) with the second element (the cube).</p>
                        <p className="leading-relaxed">Connect a third part of the lamp (e.g., the heavy bottom) with the third element (the ice cream).</p>
                        <p className="leading-relaxed">For each connection, you imagine only the two images involved, and you imagine them both as large. After creating the three separate connections, you can then imagine the entire association as a whole, with the notebook, cube, and ice cream attached to the lamp.</p>
                        <p className="leading-relaxed">This method of creating an association with a distinct base is crucial because it allows you to reuse the same alpha codes (like the code for the number &apos;26&apos;) many times in different associations without them getting mixed up. A sequence of associations is then remembered by connecting their bases, either to additional support images or directly to each other.</p>
                        <p className="leading-relaxed">Alpha Codes and Speed Memorization</p>
                        <p className="leading-relaxed">The main bottleneck in memorization is the encoding stage—transforming the information into visual images. Alpha Codes are pre-memorized, comfortable visual images that represent repeating elements of information (like numbers, months, or letters). Their main function is to eliminate the slow encoding stage, allowing for much higher memorization speeds.</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">In NFS, we have alpha codes for:</h3>
                        </div>
                        <p className="leading-relaxed">Two-digit numbers (00-99)</p>
                        <p className="leading-relaxed">Three-digit numbers (000-999)</p>
                        <p className="leading-relaxed">Months&apos; names</p>
                        <p className="leading-relaxed">Days of the week</p>
                        <p className="leading-relaxed">Alphabet letters</p>
                        <p className="leading-relaxed">Common names</p>
                        <p className="leading-relaxed">And many more, which you can create for your specific needs (e.g., legal terms, chemical substances).</p>
                        <p className="leading-relaxed">The alpha codes for two-digit numbers (00-99) are absolutely essential and must be learned by heart to a reflex level.</p>
                        <p className="leading-relaxed">Rules for Handling Alpha Codes</p>
                        <p className="leading-relaxed">Unique and Fixed: Each alpha code must be a unique image and must always represent the same element (e.g., &apos;26&apos; is always a &quot;tape&quot;). This allows you to search your memory for all information containing that element.</p>
                        <p className="leading-relaxed">Never a Base: Alpha Codes must never be used as an association base. They are always elements.</p>
                        <p className="leading-relaxed">Never Connected to Each Other: Alpha Codes must not be connected directly among themselves. This is a very common and critical mistake that leads to the self-destruction of information. They must always be connected to a non-alpha code image (usually the association base).</p>
                        <p className="leading-relaxed">How to Regulate the Memorization Process</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">The memorization process is fully under your control. Here's how you can regulate it, using a random string of numbers as an example:</h3>
                        </div>
                        <p className="leading-relaxed">Your Action	Result</p>
                        <p className="leading-relaxed">Transform the numbers into images and memorize their order.	You&apos;ll remember all the numbers, but most will be lost within an hour due to spontaneous erasure.</p>
                        <p className="leading-relaxed">Repeat the memorized numbers a few times by recalling them from memory.	The numbers will be stored for about 6 weeks.</p>
                        <p className="leading-relaxed">Connect them to a support image system and ensure periodical recollection (at least once every two months).	The numbers are available for recall at any moment, for a lifetime.</p>
                        <p className="leading-relaxed">Mnemotechnical Effects</p>
                        <p className="leading-relaxed">When you use NFS, you&apos;ll start to notice certain regularities in how memory works. Understanding these allows you to avoid mistakes.</p>
                        <p className="leading-relaxed">Association Erasure Effect: Connections created only once start to break down after about an hour. Also, if you memorize a new image onto a support image that already holds information, the previous information will be erased. This is useful for training exercises, but you must be careful not to overwrite information you want to keep.</p>
                        <p className="leading-relaxed">The Associative Chain Turning Effect: When memorizing a long chain of images, if you get distracted, the chain can &quot;revolve&quot; in your mind and you&apos;ll lose your place. Over time, the middle links of a long chain will be forgotten, leaving only the beginning and end. To avoid this, NFS does not use long sequences. We use associations, where the longest sequence is just two images.</p>
                        <p className="leading-relaxed">First Image Effect: When you&apos;re trying to choose an image to encode something, the right one is usually the first one that pops into your head, even if you doubt it.</p>
                        <p className="leading-relaxed">Immediate Anamnesis Effect: With repetition, you&apos;ll find that you start to recall the information directly in its original form (e.g., as a number), without needing to consciously decode the visual images first.</p>
                        <p className="leading-relaxed">Associative Anamnesis Effect: A single perceived image can instantly trigger a cascade of additional information based on previously created connections. This shows that human memory works on one simple principle: Stimulus → Reaction.</p>
                        <p className="leading-relaxed">Let&apos;s recap the four stages with a concrete example. Imagine you need to memorize: &quot;The battle of Crecy took place on the 26th of August, 1346.&quot;</p>
                        <p className="leading-relaxed">Stage 1: Encoding</p>
                        <p className="leading-relaxed">You first transform the significant elements of the information message into visual images.</p>
                        <p className="leading-relaxed">Crecy → (by consonance) a fleecy crab</p>
                        <p className="leading-relaxed">26 → (alpha code) a tape</p>
                        <p className="leading-relaxed">August → (alpha code) mustard</p>
                        <p className="leading-relaxed">1346 → (we break it into 13 and 46) a bat and a hook</p>
                        <p className="leading-relaxed">Now the information is prepared for memorization.</p>
                        <p className="leading-relaxed">Stage 2: Memorization (Creating the Association)</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">This is where you create the connections. You choose an association base (the &quot;crab,&quot; since it&apos;s not a alpha code). Then you consecutively create the connections:</h3>
                        </div>
                        <p className="leading-relaxed">Connect a part of the crab (e.g., a claw) to the &quot;tape&quot; (26).</p>
                        <p className="leading-relaxed">Connect another part (e.g., the head) to the &quot;mustard&quot; (August).</p>
                        <p className="leading-relaxed">Connect a third part (e.g., the shell) to the &quot;bat&quot; (13).</p>
                        <p className="leading-relaxed">Connect a fourth part (e.g., a leg) to the &quot;hook&quot; (46).</p>
                        <p className="leading-relaxed">The information is now memorized as a single, integrated association. The standard time to create these four connections would be 24 seconds (6 seconds each).</p>
                        <p className="leading-relaxed">Stage 3: Sequence Memorization</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">Now, let&apos;s say you need to memorize a chronological table of 50 dates. You will have 50 separate associations. To remember them in order and be able to recall them without a prompt, you must fix their sequence. You do this in one of two ways:</h3>
                        </div>
                        <p className="leading-relaxed">Connect the base of each association (the &quot;crab&quot; in our case) to an additional, pre-memorized support image.</p>
                        <p className="leading-relaxed">Connect the bases of the associations directly to each other, forming an Information Block that is then attached to a single support image.</p>
                        <p className="leading-relaxed">Stage 4: Connection Fixation in the Brain</p>
                        <p className="leading-relaxed">The connections you&apos;ve created are in your electric memory. To store them for the long term, they need to be activated multiple times. This is done through the &quot;Active Repetition Method.&quot;</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">The key here is that repetition in NFS means multiple REMEMBERING (recollection), not multiple perceptions (re-reading). You must repeat the data by recalling it from your memory. A good approximate scheme is:</h3>
                        </div>
                        <p className="leading-relaxed">First recall: 40-60 minutes after memorization.</p>
                        <p className="leading-relaxed">Second recall: ~3 hours after the first.</p>
                        <p className="leading-relaxed">Third recall: ~6 hours after the second.</p>
                        <p className="leading-relaxed">Fourth recall: The next morning.</p>
                        <p className="leading-relaxed">After this initial intensive fixation over 3-4 days, the data will be stored for about 6 weeks. To keep it for a lifetime, you need to recall it at least once every 6 weeks.</p>
                      </motion.div>
                    )}

                    {activeTab === 'part4' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="mb-8">
                          <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                              <Target className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Chapter 4: Your Encoding Toolkit</h2>
                          </div>
                        </div>
                        <p className="leading-relaxed">Here are the specific techniques you&apos;ll use to transform any kind of information into visual images.</p>
                        <p className="leading-relaxed">
                          <Link href="/alpha-code" className="text-primary hover:text-primary/80 underline font-semibold transition-colors">
                            The Alpha Codes (AC)
                          </Link>
                        </p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">This code is used to transform two and three-digit numbers into words, which then give you a visual image. Each digit from 0 to 9 corresponds to one or more consonant letters:</h3>
                        </div>
                        <p className="leading-relaxed">1: N</p>
                        <p className="leading-relaxed">2: TH, Z</p>
                        <p className="leading-relaxed">3: B</p>
                        <p className="leading-relaxed">4: W, V, K</p>
                        <p className="leading-relaxed">5: F, R</p>
                        <p className="leading-relaxed">6: J, P, X</p>
                        <p className="leading-relaxed">7: S, D</p>
                        <p className="leading-relaxed">8: G, Q, L</p>
                        <p className="leading-relaxed">9: C</p>
                        <p className="leading-relaxed">0: M</p>
                        <p className="leading-relaxed">To encode a number like 35, you get the letters B and FR. You can then form a word like BeeR. For 828, you get GQL - THZ - GQL, which can become GaZeLle. The significant consonant letters should be the first ones in the word.</p>
                        <p className="leading-relaxed">Other Encoding Techniques</p>
                        <p className="leading-relaxed">Word Representation with an Image: This is the simplest one. For words that already have a clear visual meaning (e.g., &quot;dog,&quot; &quot;match&quot;), you just amplify the image in your mind to make it large, volumetric, in color, and detailed.</p>
                        <p className="leading-relaxed">Symbolization Technique: Used for abstract words (e.g., &quot;cold&quot; → ice; &quot;time&quot; → watch; &quot;love&quot; → heart). You choose a concrete visual image that symbolizes the abstract concept for you.</p>
                        <p className="leading-relaxed">Linking to Familiar Information Technique: Used when an element of information automatically makes you think of a visual image (e.g., the number &quot;110&quot; → an electric plug; the planet &quot;Mars&quot; → a Mars candy bar).</p>
                        <p className="leading-relaxed">Encoding by Consonance Technique: Used when a new word, name, or term sounds like a word you already know (e.g., &quot;Factor&quot; → tractor; the Japanese word &quot;kubi&quot; (neck) → cube).</p>
                        <p className="leading-relaxed">Creating a Word from Syllables Technique: A crucial technique for long names or terms. You break the word into syllables and then complete each syllable to form an image-word. For example, WISCONSIN becomes WIS-CON-SIN, which can be encoded as an association of WISent + CONdom + SINker.</p>
                        <p className="leading-relaxed">Method of Clue Associations (MCA): This is a combination of the five previous techniques, used spontaneously depending on the word. It allows you to create an association that gives you a &quot;clue&quot; to the pronunciation of a new word.</p>
                        <p className="leading-relaxed">Encoding Images into Sounds: To memorize the sounds of a new alphabet, you choose an image where part of the word is pronounced like the sound (e.g., for the Japanese sound &apos;KA,&apos; you could use the image of a &apos;KAyak&apos;).</p>
                        <p className="leading-relaxed">Encoding Signs into Images: To memorize the written form of a new alphabet, you represent each part of the sign as a three-dimensional object in your imagination. You can then connect the image for the sound with the image for the sign.</p>
                        <p className="leading-relaxed">The Distinctive Feature Technique: Used for memorizing similar objects, especially people. You single out a unique distinctive feature (a nickname, a physical trait, a hobby) and use that image to represent the person.</p>
                        <p className="leading-relaxed">The Information Compression Method: Used for encoding short text extracts. You read the text, find its main idea (give it a title), and then choose a single visual image to represent that main idea. You then memorize the sequence of these representative images.</p>
                      </motion.div>
                    )}

                    {activeTab === 'part5' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="mb-8">
                          <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                              <Target className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Chapter 5: Memorization - Making the Connections</h2>
                          </div>
                        </div>
                        <p className="leading-relaxed">Now we move to the second stage: the memorization itself. This is where you connect the visual images you created during the encoding stage.</p>
                        <p className="leading-relaxed">Connecting Two Images</p>
                        <div className="mt-6 mb-3 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Lightbulb className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl md:text-2xl font-bold text-primary">This is the fundamental action. Images are always connected in pairs. When you connect them, you must observe a strict sequence to know which is first and which is second. We use three conventions:</h3>
                        </div>
                        <p className="leading-relaxed">The second image pierces the first one.</p>
                        <p className="leading-relaxed">The second image is placed on top of the first one.</p>
                        <p className="leading-relaxed">The second image is placed to the right of the first one.</p>
                        <p className="leading-relaxed">Choose whichever connection is most comfortable for you. The key is that the two images must touch so they can be encircled with one continuous line. And remember: when creating the connection, both images must be imagined as LARGE.</p>
                        <p className="leading-relaxed">Creating an Association</p>
                        <p className="leading-relaxed">An association is a group of images (from 2 to 6) that encodes a single information message. It always has a LARGE base and MEDIUM-SIZED elements. It is formed by consecutively connecting the base to each of the elements.</p>
                        <p className="leading-relaxed">Connecting Associations</p>
                        <p className="leading-relaxed">A sequence of associations is memorized in two ways. The most common is connecting the base of each association to an auxiliary support image. The other way is to connect the bases of the associations directly to each other using the &quot;Link Method,&quot; where you link images in sequence by connecting a part of the first image to the next. This gathers monotype data into an Information Block.</p>
                      </motion.div>
                    )}

                    {activeTab === 'part6' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="mb-8">
                          <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                              <Target className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Chapter 6: Sequence Memorization</h2>
                          </div>
                        </div>
                        <p className="leading-relaxed">Here are the techniques you&apos;ll use to form the systems of support images that act as your mental filing cabinet.</p>
                        <p className="leading-relaxed">The Memory Palace Method: You choose a sequence of familiar objects in a room or along a route you know well (e.g., door, light switch, coat rack, etc.). These connections are already in your brain, so you just need to fix their sequence.</p>
                        <p className="leading-relaxed">The Free Association Method: You remember a sequence of images that have natural interrelations (e.g., cup → teaspoon → saucer → cake → cake box...).</p>
                        <p className="leading-relaxed">Singling Out Parts of an Image: You take a single complex object (like a car) and use its parts as a sequence of support images (e.g., headlight, bumper, hood, windshield...).</p>
                        <p className="leading-relaxed">The &quot;Link&quot; Method: You connect a sequence of images where all images are the same large size. This is used for short sequences or for training exercises, as long chains are unstable over time.</p>
                        <p className="leading-relaxed">The &quot;Link Method&quot;: You connect a sequence by linking each image to a part of the previous one, creating a chain. This is used to connect association bases directly.</p>
                        <p className="leading-relaxed">Memorizing by Ordinal Numbers / Alphabetical Order: These methods use alpha codes for numbers or letters as the primary &quot;pegs.&quot; They are useful for creating structured systems, like a mental phone directory organized alphabetically.</p>
                        <p className="leading-relaxed">The Returning Method: A combined technique used for memorizing texts with lots of precise data. It ensures that alpha codes are isolated and not connected directly to each other.</p>
                        <p className="leading-relaxed">Fixed Sequence: Creating a short, well-memorized chain of random images that you can then attach to other support images to multiply their number.</p>
                        <p className="leading-relaxed">Invisible Image Parts: Using the internal parts of an object (what&apos;s inside a radio) as support images. This is extremely reliable as internal and external connections don&apos;t interfere.</p>
                        <p className="leading-relaxed">Numeration with Alpha Codes: You can &quot;label&quot; any random image with a alpha code (e.g., connect the image for &apos;Monday&apos; to a car) to create a support image for that day. This method allows for the creation of a virtually endless support image system.</p>
                      </motion.div>
                    )}

                    {activeTab === 'part7' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="mb-8">
                          <div className="flex items-center gap-4 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-accent">
                              <Target className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold">Chapter 7: Connection Fixation in the Brain</h2>
                          </div>
                        </div>
                        <p className="leading-relaxed">This is the final, crucial stage. The connections you create are temporary unless you fix them.</p>
                        <p className="leading-relaxed">The Active Repetition Method</p>
                        <p className="leading-relaxed">As we&apos;ve covered, repetition in NFS means multiple acts of remembering (recall), not re-reading. It&apos;s done to fix information, not to memorize it.</p>
                        <p className="leading-relaxed">Test Remembering: Immediately after memorizing, write down or record what you&apos;ve learned to check for errors.</p>
                        <p className="leading-relaxed">Error Correction: Go back and re-memorize any missing or incorrect data.</p>
                        <p className="leading-relaxed">Multiple Recalls: Only after you are sure you can reproduce the information perfectly should you begin the fixation process. An approximate schedule is to recall the data after 1 hour, then 3 hours later, then 6 hours later, then the next morning. Intensive recall over the first 3-4 days is key.</p>
                        <p className="leading-relaxed">Long-Term Maintenance: To store the information for life, recall it at least once every 6 weeks.</p>
                        <p className="leading-relaxed">Different Ways to Repeat</p>
                        <p className="leading-relaxed">Viewing Support Images and Association Bases: A very fast repetition method where you quickly &quot;page through&quot; the support images and association bases in your imagination, intentionally suppressing your inner voice. This is for maintaining large volumes of already-fixed data.</p>
                        <p className="leading-relaxed">Repetition with Complete Decoding: This is used during the initial 3-4 day fixation period. As you view the image association in your mind, you also use your inner voice to translate it back into its original form (e.g., you see the images for 389-53-04 and you say to yourself, &quot;three hundred eighty nine, fifty three, zero four&quot;).</p>
                        <p className="leading-relaxed">Inner Speech and Inner Drawing Techniques: These are used to fix information at the reflex level (alpha codes, foreign words, new signs). It involves activating three analytical systems at once: imagine the visual image, mentally pronounce its name, and mentally &quot;draw&quot; its written form with your eyes.</p>
                        <p className="leading-relaxed">Remember, developing the skill of repetition is just as important as developing the skill of memorization. You must train yourself to repeat information just as meticulously as you train yourself to memorize it.</p>
                        <p className="leading-relaxed">Your Path Forward: The Study Courses</p>
                        <p className="leading-relaxed">If you&apos;ve studied this material closely, you&apos;re ready to begin your practical training. The NeuroFlow System study course consists of five interconnected courses with exercises that provide a gradual increase in volume and complexity.</p>
                        <p className="leading-relaxed">Intensive Training (Introduction Course): A detailed study of the separate memorization techniques, building your skill up to memorizing 100 elements at a time and developing powerful attention stability.</p>
                        <p className="leading-relaxed">First Database (Basic Course): Learning the techniques for 25 basic kinds of information (phone numbers, dates, formulas, etc.), with the ability to selectively retrieve and relocate information in your memory.</p>
                        <p className="leading-relaxed">Foreign Languages (Special Course): Training in the memorization of foreign words and phrases, covering everything from vocabulary and grammar to full dialogues.</p>
                        <p className="leading-relaxed">Textual Information (Special Course): Learning to memorize everything from jokes and short stories up to entire books and complex reference materials.</p>
                        <p className="leading-relaxed">Codes and Passwords (Special Course): Teaches you how to reliably keep sensitive numerical data in your memory, from email passwords to credit card and bank account numbers.</p>
                        <p className="leading-relaxed">Welcome to The NeuroFlow System! Let&apos;s build your phenomenal memory, together.</p>
                        <p className="leading-relaxed">From here you want to head over to the tools section and take the Skills Test. It&apos;ll give you a sense of where your memory skills are currently Once you&apos;ve done that, you&apos;ll be all set to dive into the lessons.</p>
                      </motion.div>
                    )}

                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex justify-between items-center"
          >
            <Button
              variant="outline"
              onClick={() => {
                const currentIndex = tabs.findIndex(t => t.id === activeTab);
                if (currentIndex > 0) {
                  setActiveTab(tabs[currentIndex - 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={activeTab === 'intro'}
              className="group"
            >
              <ChevronRight className="h-4 w-4 mr-2 rotate-180 group-hover:-translate-x-1 transition-transform" />
              Previous
            </Button>

            <Badge variant="outline" className="text-sm px-4 py-2">
              {tabs.find(t => t.id === activeTab)?.label}
            </Badge>

            <Button
              onClick={() => {
                const currentIndex = tabs.findIndex(t => t.id === activeTab);
                if (currentIndex < tabs.length - 1) {
                  setActiveTab(tabs[currentIndex + 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              disabled={activeTab === 'part7'}
              className="group bg-gradient-to-r from-primary to-accent"
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
