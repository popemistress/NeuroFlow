"use client";

import { motion } from 'framer-motion';
import { Header } from '@/components/layout/header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowLeft, Scale } from 'lucide-react';
import Link from 'next/link';

export default function CopyrightPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Copyright & Legal" />
      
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

        <div className="relative container mx-auto px-4 py-8 md:py-12 max-w-4xl">
          
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/10 via-background to-accent/10 shadow-2xl backdrop-blur-sm overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 animate-pulse" />
              <CardContent className="p-8 md:p-12 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <motion.div 
                    className="p-4 rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Scale className="h-16 w-16 text-white" />
                  </motion.div>
                  <div className="flex-1 text-center md:text-left">
                    <motion.h1 
                      className="font-headline text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      Copyright & Legal Information
                    </motion.h1>
                    <motion.p 
                      className="text-lg md:text-xl text-muted-foreground"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      Important Terms & Conditions
                    </motion.p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Content Area */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="shadow-2xl border-primary/20 bg-background/95 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12">
                <div className="prose prose-lg prose-invert prose-headings:font-headline prose-headings:text-primary prose-p:text-foreground/90 prose-strong:text-foreground prose-strong:font-semibold max-w-none space-y-4">
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6"
                  >
                    <div className="p-5 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border-l-4 border-primary my-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-primary mb-1">Copyright:</p>
                          <p className="text-foreground/90">
                            This content is copyrighted, with all rights reserved. It&apos;s illegal to copy, distribute, or create derivative works from this material, in whole or in part.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border-l-4 border-primary my-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-primary mb-1">Disclaimer:</p>
                          <p className="text-foreground/90">
                            This primer is packed with ideas, opinions, and techniques to boost your learning. Our goal is to provide helpful and useful material. However, we&apos;re not providing medical, health, or any other personal professional services. Before you try any of the information here, it&apos;s a great idea to chat with your doctor or another competent professional, just to be safe. You are responsible for ensuring you&apos;re following all legal and other requirements while using these techniques.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border-l-4 border-primary my-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-primary mb-1">Liability:</p>
                          <p className="text-foreground/90">
                            You agree not to hold the author or publisher liable for any loss, damage, or expense connected with the use, misuse, or inability to use this material.
                          </p>
                        </div>
                      </div>
                    </div>

                  </motion.div>
                  
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <Link href="/manual">
              <Button
                variant="outline"
                className="group"
              >
                <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Memory Primer
              </Button>
            </Link>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
