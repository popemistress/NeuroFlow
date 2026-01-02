// Manual content component - separated for easier management
import { motion } from 'framer-motion';
import { Target, Lightbulb, CheckCircle, Sparkles, Brain, Zap } from 'lucide-react';

export const IntroContent = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="space-y-6"
  >
    <p className="text-lg leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-2 first-letter:float-left">
      Welcome to The NeuroFlow System! Hey there, and welcome!
    </p>
    
    <p className="leading-relaxed">
      I&apos;m thrilled you&apos;re here and ready to unlock the incredible power of your mind with The NeuroFlow System (NFS). 
      This guide is your personal handbook, your theoretical base for everything we&apos;re about to build together. 
      Think of it as the blueprint for your new, phenomenal memory.
    </p>

    <p className="leading-relaxed">
      We&apos;re going to dive deep into how your memory actually works and explore all the fundamental techniques that make 
      the NeuroFlow System so incredibly effective. You&apos;ll learn how to memorize virtually any type of information you 
      can think of—from numbers and new languages to names, faces, and entire texts.
    </p>

    <div className="my-8 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
      <p className="text-lg font-medium">
        <strong className="text-primary">A quick heads-up:</strong> some of the concepts we&apos;ll cover need a bit of hands-on 
        practice to really click. This manual lays the groundwork, but the real magic happens when you pair this knowledge with 
        practical training.
      </p>
    </div>

    <div className="my-8 p-6 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-center">
      <p className="text-xl font-bold flex items-center justify-center gap-2">
        <Zap className="h-6 w-6" />
        Ready to get started? Let&apos;s begin this incredible journey.
      </p>
    </div>

    <div className="mt-8 mb-4 flex items-center gap-3">
      <div className="p-2 rounded-lg bg-primary/10">
        <Lightbulb className="h-5 w-5 text-primary" />
      </div>
      <h3 className="text-2xl font-bold text-primary">A Quick Note Before We Begin</h3>
    </div>

    <div className="space-y-4">
      <div className="p-5 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border-l-4 border-primary">
        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <p className="font-bold text-primary mb-1">Copyright:</p>
            <p className="text-foreground/90">
              This content is copyrighted, with all rights reserved. It&apos;s illegal to copy, distribute, or create 
              derivative works from this material, in whole or in part.
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border-l-4 border-primary">
        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <p className="font-bold text-primary mb-1">Disclaimer:</p>
            <p className="text-foreground/90">
              This manual is packed with ideas, opinions, and techniques to boost your learning. However, I&apos;m not 
              providing medical, health, or any other personal professional services.
            </p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

// Placeholder for other parts - will be populated with full content
export const Part1Content = () => (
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
    <p className="text-lg">Full content from test.txt for Chapter 1 will be displayed here...</p>
  </motion.div>
);
