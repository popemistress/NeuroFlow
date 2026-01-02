'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { HelpCircle, Search, ArrowLeft, BrainCircuit } from 'lucide-react';

const faqs = [
  {
    question: 'What is the Neuro Academy System?',
    answer: 'The Neuro Academy System is a comprehensive memory training program that teaches you proven techniques to dramatically improve your memory. It combines ancient memory methods with modern cognitive science to help you remember anything from numbers to names to complex information, utilizing the Memory Palace technique, Link Method, Chain Method, and specialized training exercises.',
  },
  {
    question: 'Will I eventually run out of memory space, similar to a hard disk reaching capacity?',
    answer: 'No, the human brain does not function like a hard disk with finite storage capacity. Unlike digital storage devices, your brain has virtually unlimited capacity for storing information. The Memory Palace technique and other mnemonic systems leverage your brain\'s natural ability to create and maintain neural connections. As you continue to practice, you strengthen existing pathways and create new ones without displacing previously learned information. Research in neuroscience demonstrates that memory capacity is effectively limitless when proper encoding and retrieval techniques are employed.',
  },
  {
    question: 'Does your memory training incorporate mnemonics, associations, and phonetic systems?',
    answer: 'Yes, the Neuro Academy curriculum is built upon these fundamental principles. Our training extensively utilizes mnemonic devices, visual associations, and phonetic encoding systems (such as Alpha Codes) to transform abstract information into memorable, concrete images. The program teaches you to create meaningful connections between pieces of information through storytelling and visual imagery, which are then stored in pre-memorized mental locations within your Memory Palace.',
  },
  {
    question: 'Is this course appropriate for children?',
    answer: 'Absolutely. The Neuro Academy course is suitable for learners of all ages, including children. The techniques taught are beneficial for academic performance, and many parents have successfully enrolled their children in the program. The progressive lesson structure allows younger learners to advance at their own pace, starting with foundational techniques and gradually building to more advanced applications. These memory skills can significantly enhance a child\'s academic performance and learning capabilities.',
  },
  {
    question: 'How can I verify the legitimacy of this program? What evidence supports its effectiveness?',
    answer: 'The Neuro Academy is based on scientifically validated memory techniques that have been used for centuries, including the Method of Loci (Memory Palace), which dates back to ancient Greece. Our curriculum incorporates modern cognitive science research and proven mnemonic systems. The techniques taught are the same methods used by memory champions in international competitions. Additionally, our platform provides structured lessons, interactive tools, virtual Memory Palaces through MatterPort integration, and progress tracking features that demonstrate measurable improvement in memory performance.',
  },
  {
    question: 'What are the advantages of developing an exceptional memory?',
    answer: 'Developing a phenomenal memory provides numerous benefits across all aspects of life. Academically, it enables faster learning, better retention of complex material, and improved examination performance. Professionally, it enhances your ability to recall names and faces, remember important details during meetings, deliver presentations without notes, and master technical information. Personally, it improves cognitive function, increases confidence, saves time on studying and review, and provides a competitive advantage in virtually any field requiring information retention and recall.',
  },
  {
    question: 'Will I be capable of memorizing lectures in real-time?',
    answer: 'Yes, with sufficient practice and mastery of the techniques taught in this course, you will develop the ability to memorize lectures as they are delivered. The Link Method and Chain Method are particularly effective for creating memorable sequences of information in real-time. The Quick Image Scrolling technique allows you to rapidly encode information into your Memory Palace during lectures. However, this advanced skill requires consistent practice and progression through the lesson levels to achieve proficiency.',
  },
  {
    question: 'How quickly will I observe improvement in my memory capabilities?',
    answer: 'Most students begin experiencing noticeable improvements within the first week of consistent practice. Initial results typically include enhanced recall of simple information and improved ability to remember lists and sequences. However, developing mastery of the complete system generally requires 30 to 90 days of dedicated practice. The rate of improvement varies based on individual commitment, practice frequency, and the complexity of information being memorized. Consistent daily practice of 15-30 minutes yields optimal results.',
  },
  {
    question: 'Will completing this course enhance my cognitive processing speed and decision-making abilities?',
    answer: 'Yes, the mental exercises and techniques taught in this course strengthen overall cognitive function. Regular practice of visualization, association creation, and mental navigation through Memory Palaces enhances neural plasticity and cognitive processing efficiency. Students frequently report improvements in mental clarity, faster information processing, enhanced problem-solving abilities, and better decision-making skills as secondary benefits of memory training.',
  },
  {
    question: 'Will this training improve my attention and concentration?',
    answer: 'Absolutely. The practice of creating vivid mental images, maintaining focus during visualization exercises, and navigating through Memory Palaces inherently develops sustained attention and concentration. The techniques require deliberate, focused mental effort, which strengthens your ability to maintain attention over extended periods. Many students report significant improvements in their capacity to concentrate on tasks and resist distractions after consistent practice.',
  },
  {
    question: 'Will I develop the ability to memorize faces and names effectively?',
    answer: 'Yes, the course includes specific techniques designed for memorizing faces and names. The system teaches you to create distinctive visual associations between facial features and name mnemonics, which are then stored in your Memory Palace. This is one of the 25+ information types covered in the curriculum. With practice, you will develop the ability to remember names and faces instantly upon introduction, a skill that proves invaluable in both professional and social contexts.',
  },
  {
    question: 'Will this system reduce the time required for studying and learning?',
    answer: 'Yes, significantly. Once you have mastered the techniques, you will be able to memorize information much more rapidly than through traditional repetition-based study methods. The structured encoding process and efficient retrieval mechanisms eliminate the need for extensive review sessions. Students consistently report substantial reductions in study time while simultaneously achieving better retention and recall. The initial investment in learning the system yields long-term time savings throughout your academic or professional career.',
  },
  {
    question: 'Will this training improve my academic performance and grades?',
    answer: 'Yes, the Neuro Academy system is specifically designed to enhance academic performance. The techniques are highly effective for memorizing vocabulary, formulas, historical dates, scientific concepts, technical terminology, and complex theoretical material. Students who apply these methods consistently report significant improvements in examination scores and overall academic achievement. The ability to rapidly encode and reliably recall information provides a substantial competitive advantage in academic settings.',
  },
  {
    question: 'Is it accurate that the Neuro Academy System can facilitate behavioral modification? How does this process function?',
    answer: 'Yes, the Neuro Academy System (NFS) can support behavioral change through the systematic application of memory techniques to reinforce desired behaviors and thought patterns. By creating vivid mental associations and storing behavioral cues in your Memory Palace, you can establish strong neural pathways that support habit formation and behavioral modification. The visualization and association techniques can be applied to anchor positive behaviors, create mental triggers for desired actions, and establish consistent behavioral patterns through deliberate mental rehearsal and reinforcement.',
  },
  {
    question: 'Will this course assist with memorizing medical and technical texts?',
    answer: 'Absolutely. The Neuro Academy curriculum includes specialized lessons for memorizing technical terminology, medical information, and complex textual material. The 4-level Memory Palace system provides 100 distinct storage locations, each capable of holding detailed information. The techniques for converting abstract concepts into concrete visual images are particularly effective for medical terminology, anatomical structures, pharmaceutical information, and technical specifications. Many medical and engineering students have successfully applied these methods to master their coursework.',
  },
  {
    question: 'Will this course facilitate foreign language acquisition and vocabulary retention?',
    answer: 'Yes, the system includes specific applications for foreign language learning. The phonetic encoding techniques and visual association methods are exceptionally effective for memorizing vocabulary, grammatical structures, and language patterns. By creating memorable connections between foreign words and their meanings through vivid imagery and storing them systematically in your Memory Palace, you can rapidly build extensive vocabulary in any language. The techniques work equally well for all languages and can dramatically accelerate the language learning process.',
  },
  {
    question: 'I have experienced difficulties with long-term memory retention. Will this course address this issue?',
    answer: 'Yes, this course is specifically designed to strengthen long-term memory retention. The system employs scientifically validated spacing and repetition techniques, including Quick Image Scrolling, Full Decoding, and Number/Symbol Reinforcement, which are specifically designed to transfer information from short-term to long-term memory. The Memory Palace technique creates strong, durable neural pathways that facilitate long-term retention. Consistent application of these methods will significantly improve your ability to retain information over extended periods.',
  },
  {
    question: 'I have been diagnosed with Attention Deficit Disorder (ADD). Will this course be effective for me?',
    answer: 'Yes, many individuals with ADD have successfully benefited from this program. The structured, systematic approach and the engaging nature of creating vivid mental images can actually help maintain focus and attention. The techniques provide clear frameworks for organizing information, which can be particularly beneficial for individuals with attention challenges. The ability to practice in short, focused sessions aligns well with ADD management strategies. However, we recommend consulting with your healthcare provider and potentially adjusting the practice schedule to accommodate your specific needs.',
  },
  {
    question: 'I am 50 years of age. Will my age present a barrier to learning these techniques?',
    answer: 'No, age is not a barrier to learning and benefiting from these memory techniques. Research in neuroplasticity demonstrates that the brain retains the ability to form new neural connections throughout life. In fact, memory training can be particularly beneficial for older adults as it helps maintain cognitive function and may contribute to cognitive reserve. The progressive lesson structure allows you to advance at a comfortable pace regardless of age. Many successful students are in their 50s, 60s, and beyond.',
  },
  {
    question: 'How practical and applicable is the Neuro Academy System in everyday situations?',
    answer: 'The Neuro Academy System is highly practical for daily life applications. Beyond academic and professional uses, the techniques can be applied to remember shopping lists, appointments, schedules, directions, phone numbers, addresses, passwords, and countless other everyday information needs. The system teaches you to memorize 25+ different types of information, all of which have direct practical applications. Once mastered, these techniques become automatic mental tools that you can deploy instantly in any situation requiring memory.',
  },
  {
    question: 'I do not consider myself a visual person. Will these techniques still be effective for me?',
    answer: 'Yes, the course includes visualization training as a core component. The ability to create mental images is a skill that can be developed through practice, not an innate talent. The progressive lessons guide you through exercises specifically designed to strengthen your visualization capabilities. Most people who initially consider themselves "non-visual" discover that they can develop strong visualization skills with consistent practice. The structured training approach ensures that you develop this ability gradually and systematically. Additionally, we offer an image generation feature in the tools section to assist individuals with creating support images.',
  },
  {
    question: 'Is it genuinely possible to memorize entire books using this system?',
    answer: 'Yes, with sufficient practice and dedication, it is entirely possible to memorize complete books. The 4-level Memory Palace system provides 100 storage locations (4 parts × 5 objects × 5 parts per object), and you can create multiple palaces as needed. Memory champions regularly demonstrate the ability to memorize entire decks of cards, long texts, and extensive information sets using these exact techniques. The Text Memorization lessons provide specific guidance for memorizing extended written material. While memorizing an entire book requires significant time and effort, the system provides all the necessary tools and techniques to accomplish this goal.',
  },
  {
    question: 'The system appears to require substantial effort. Is this accurate?',
    answer: 'Initially, learning and applying these techniques does require focused effort and consistent practice. However, this investment yields exponential returns. As the techniques become automatic through practice, the effort required decreases substantially while the benefits continue to compound. The initial learning curve is comparable to acquiring any valuable skill—it requires dedication, but the long-term advantages far outweigh the initial investment. Most students find that the time saved through efficient memorization quickly surpasses the time invested in learning the system.',
  },
  {
    question: 'What is the recommended frequency of lesson completion per week?',
    answer: 'For optimal results, we recommend completing lessons at a pace that allows for adequate practice and consolidation of each technique before advancing. A sustainable approach is to complete 4-5 lessons per week while dedicating daily practice time (1-2 hours) to reinforcing the techniques learned. Quality of practice is more important than speed of progression. It is preferable to thoroughly master each level before advancing rather than rushing through the curriculum without adequate practice.',
  },
  {
    question: 'Is there value in memorizing information without comprehending it?',
    answer: 'While the techniques can be used to memorize information mechanically, we strongly advocate for understanding the material you memorize. Comprehension and memory are complementary processes that reinforce each other. The ideal approach is to first understand the information, then use these techniques to ensure reliable retention and recall. However, in certain contexts (such as memorizing vocabulary in an unfamiliar language or specific codes and numbers), initial memorization can precede full comprehension. The techniques are most powerful when applied to information you understand.',
  },
  {
    question: 'Are there limitations to the volume of information I can memorize using the Neuro Academy System?',
    answer: 'There are no practical limits to the amount of information you can memorize using this system. You can create an unlimited number of Memory Palaces, each containing 100 distinct storage locations. The platform allows you to create and manage multiple virtual palaces through the Tools section. As you become more proficient, you can develop increasingly sophisticated encoding strategies and expand your palace network indefinitely. The only practical limitation is the time available for encoding and maintaining the information.',
  },
  {
    question: 'Is visualization training included in the Neuro Academy curriculum?',
    answer: 'Yes, visualization training is a fundamental component of the Neuro Academy course. The lessons include specific exercises designed to develop and strengthen your visualization capabilities. You will learn to create vivid, detailed mental images and to manipulate these images in your mind. The progressive structure ensures that your visualization skills develop systematically as you advance through the levels. This training is essential for effectively implementing the Memory Palace and association techniques.',
  },
  {
    question: 'What is the duration of information retention when using the Neuro Academy System?',
    answer: 'When properly encoded and periodically reviewed using the techniques taught in the course, information can be retained indefinitely. The system employs specific review techniques—Quick Image Scrolling, Full Decoding, and Number/Symbol Reinforcement—designed to transfer information to long-term memory. With appropriate spaced repetition, memories become permanent. Many practitioners maintain information for years or even decades. The key to permanent retention is the initial quality of encoding and periodic reinforcement through the review techniques.',
  },
  {
    question: 'Does the Neuro Academy System work for memorizing any type of information?',
    answer: 'Yes, the system is designed to handle virtually any type of information. The curriculum specifically addresses 25+ different information types, including schedules and dates, faces and names, phone numbers, addresses, geographic information, technical terminology, foreign languages, anecdotes, and much more. The fundamental principle of converting abstract information into concrete visual images and storing them in Memory Palaces can be applied to any information category. If you can conceptualize it, you can memorize it using this system.',
  },
  {
    question: 'What materials and resources are included with the course?',
    answer: 'The Neuro Academy course provides comprehensive resources including: progressive lesson modules from Foundation through Expert levels, interactive tools for code testing and practice, virtual Memory Palace tours through MatterPort integration, the ability to create and manage custom Memory Palaces, detailed guides for the Memory Palace Method, Link Method, and Link Method, training exercises for Quick Image Scrolling, Full Decoding, and Number/Symbol Reinforcement, progress tracking features, and access to the complete curriculum through a responsive web platform accessible on any device.',
  },
  {
    question: 'Are there any hidden fees or additional charges beyond the initial course price?',
    answer: 'No, there are no hidden fees or additional charges. The course price includes complete access to all lessons, tools, features, and resources within the Neuro Academy platform. You receive full access to the progressive curriculum, all training tools, Memory Palace creation features, and any future updates to the course content. The pricing is transparent and comprehensive.',
  },
  {
    question: 'What distinguishes the Memory Primer from the complete course? Does the course contain material not covered in the primer?',
    answer: 'While the Memory Primer provides detailed theoretical foundations and explanations of the techniques, the complete Neuro Academy course offers significantly more value through: structured, progressive lesson modules with specific learning objectives, interactive exercises and practical applications, virtual Memory Palace tours through MatterPort integration, comprehensive training tools including code testing and practice features, systematic skill development through Foundation, Intensive, Advanced, Expert, and Master levels, specialized applications for different information types, progress tracking and assessment features, the ability to create and manage custom Memory Palaces, and ongoing access to platform updates and enhancements. The course transforms theoretical knowledge into practical, applied skills through structured practice and interactive tools.',
  },
];

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) {
      return faqs;
    }

    const query = searchQuery.toLowerCase();
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="flex min-h-screen flex-col bg-background font-body text-foreground relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background" />
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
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
              Neuro Academy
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
        <div className="container mx-auto px-4">
          <motion.div 
            className="mx-auto max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-2xl bg-background/80 backdrop-blur-sm border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-8 w-8 text-primary" />
                  <div className="flex-1">
                    <CardTitle className="font-headline text-3xl">Frequently Asked Questions</CardTitle>
                    <CardDescription className="mt-2">
                      Find answers to common questions about the Neuro Academy System
                    </CardDescription>
                  </div>
                </div>
                
                {/* Search Input */}
                <div className="relative mt-6">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search FAQs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent>
                {filteredFaqs.length > 0 ? (
                  <Accordion type="single" collapsible className="w-full">
                    {filteredFaqs.map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left font-semibold hover:text-primary">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No results found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your search terms or browse all FAQs
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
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
