
'use client';

import { Header } from '@/components/layout/header';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Home, LocateFixed, Link as LinkIcon } from 'lucide-react';

const lessons = Array.from({ length: 8 }, (_, i) => 52 + i);

export default function LessonGuideProPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Numerical Information Guide" />
      <div className="container mx-auto max-w-7xl flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-56 md:sticky top-20 self-start">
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
                  {lessons.map((lessonNum) => (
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
                        <CardTitle className="font-headline text-2xl flex items-center gap-2">
                          <LinkIcon className="h-6 w-6 text-accent" />
                          The Core Idea: Association is Key
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">The system transforms abstract information like numbers and passwords into vivid, memorable mental images. By creating strong, unusual associations, you can recall complex data with ease.</p>
                      </CardContent>
                    </Card>

                    <Card className="border-l-4 border-primary bg-card shadow-2xl">
                      <CardHeader>
                        <CardTitle className="font-headline text-2xl">
                          The 2-Level System of Support Images
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="text-center p-4 rounded-lg bg-secondary">
                            <Home className="h-10 w-10 mx-auto text-accent mb-2" />
                            <h4 className="font-semibold text-foreground mb-2">Level 1: Memory Palace</h4>
                            <p className="text-sm text-muted-foreground">Use familiar locations as "intermediate" storage spots. Think of rooms in your house, your daily commute, or any place you know well. (e.g., a light switch).</p>
                          </div>
                          <div className="text-center p-4 rounded-lg bg-secondary">
                            <LocateFixed className="h-10 w-10 mx-auto text-accent mb-2" />
                            <h4 className="font-semibold text-foreground mb-2">Level 2: Sub-Images</h4>
                            <p className="text-sm text-muted-foreground">Within your main location, focus on a specific detail. This becomes your "final" support image where you'll attach the information (e.g., a small screw on the light switch).</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </section>

            <div className="prose prose-invert max-w-none">
                <h2>Welcome to The NeuroFlow System!</h2>
                <p>Hey there, and welcome to your next step in mastering your memory. In these lessons, we're diving deep into memorizing numerical information. In today's world, we're surrounded by numbers—phone numbers, passwords, account details—and being able to recall them effortlessly is a true superpower. Let's get started!</p>
                <h3>How to Approach These Exercises</h3>
                <p>Think of me as your memory coach. To get the most out of this, follow these simple steps:</p>
                <ol>
                    <li><strong>Learn the Technique:</strong> First, really get to know the method for memorizing the numbers in each exercise.</li>
                    <li><strong>Memorize the Info:</strong> As your workout, commit all the information I give you to memory.</li>
                    <li><strong>Recall, Don't Repeat:</strong> After you've successfully recalled the information once, don't keep drilling it. The initial memorization is the key.</li>
                    <li><strong>Memorize Your Info:</strong> Now for the real magic. Write down your own personal numbers—your own logins, phone numbers, etc.—and use the same techniques to memorize them. To really lock them in, mentally review them over the next few days.</li>
                    <li><strong>Keep it Fresh:</strong> Touch base with the information you've stored every once in a while to keep it active and ready at a moment's notice.</li>
                </ol>
                <h3>Your System for Support Images</h3>
                <p>You're about to become an expert at creating powerful mental hooks, or support images, on the fly. We'll use a cool two-level system: the Memory Palace method for your main images, plus sub-images for the details.</p>
                <p>Here’s how we'll note it down:</p>
                <ul>
                    <li>The first number is your main support image (from the Memory Palace method).</li>
                    <li>The second number is the sub-image connected to it.</li>
                </ul>
                <p>For example, <code>$1.1$</code> means your first main image and the first sub-image connected to it.</p>
                <p>Let's look at an example. Imagine you need to memorize <code>1.2 + flo121737</code>. Using our system, this breaks down into alpha codes: flower + aNTeNna + Silver BaSeball.</p>
                <ul>
                    <li><strong>Main Support Image (1.):</strong> Let's say it's a "light switch" on your wall.</li>
                    <li><strong>Final Support Image (1.2):</strong> Zoom in on that light switch and picture a "small screw" holding it in place. This is where we'll anchor our information.</li>
                    <li><strong>Create the Association:</strong> Now, take your core image, the flower. Break it into two parts in your mind.
                        <ul>
                            <li>Connect the first part of the flower with an antenna.</li>
                            <li>Connect the second part of the flower with a silver baseball.</li>
                        </ul>
                    </li>
                    <li><strong>Visualize it all together:</strong> Picture a flower with an antenna sticking out of one petal and a silver baseball resting on another. Now, mentally "attach" this entire vibrant image of the flower to the small screw on the light switch.</li>
                </ul>
                <p>What if the information is only made of alpha codes? Easy! Just use one of the images as the base for the others. Let's try it with <code>1.3 + 8fTV7s3k</code>, which could be airplane + Fork + Tornado + Volley-ball.</p>
                <ul>
                    <li><strong>Main Support Image (1.):</strong> Still our "light switch."</li>
                    <li><strong>Final Support Image (1.3):</strong> Next to the switch, you see a "key" hanging on a hook.</li>
                    <li><strong>Create the Association:</strong> Since it's all images, let's use the key as our base. Imagine the key has four distinct parts.
                        <ul>
                            <li>On the first part of the key, picture a tiny airplane.</li>
                            <li>On the second part, a fork is stuck into it.</li>
                            <li>From the third part, a massive tornado is swirling.</li>
                            <li>On the fourth part, someone has balanced a big volleyball.</li>
                        </ul>
                    </li>
                    <li><strong>Visualize it all together:</strong> See the key clearly in your mind, decorated with these four crazy images.</li>
                </ul>
                <p>Now, let's put this into practice!</p>

              <section id="lesson-52" className="scroll-mt-24">
                <h2>Lesson 52: Internet & Email Logins</h2>
                <h3>1. Internet Access</h3>
                <p>Let's memorize some sample login details for an internet service provider, "AT&T"</p>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Provider: AT&T</li>
                    <li>Login: flo210737</li>
                    <li>Password: 8fTV7s3k</li>
                    <li>Tech Support: 729-33-33</li>
                    <li>Logs Page: reg.att</li>
                    <li>Free Trial: login: guest, password: att</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>1.1+ATT: On your first support image, picture the Statue of Liberty holding a computer display.</li>
                    <li>1.2+flo121737: flower + aNTeNna + Silver BaSeball.</li>
                    <li>1.3+8fTV7s3k: airplane + Fork + Tornado + Volley-ball. Remember to make the images for capital letters (T, V) feel larger and more significant in your mind!</li>
                    <li>1.4+8ITV7s3k: Here's an alternate password. Let's use image $1.4$ as the base: Deer + Scooter + Bull + Keyboard.</li>
                    <li>2.3+729−33−33: SHaCkle + BaBy + BaBy.</li>
                    <li>2.4+reg.att: Picture a web page with a giant REGister button, and the Statue of Liberty is on the display.</li>
                    <li>2.5+guest/att: Imagine a chain (representing the connection between login and password) linking a guest's suitcase to the Statue of Liberty on the display.</li>
                </ul>
                <h4>Now, It's Your Turn: Code and Memorize This!</h4>
                <ul>
                    <li>Provider: Spectrum</li>
                    <li>Login: int1092536</li>
                    <li>Password: cys4xG4s</li>
                    <li>Tech Support: 363-21-11</li>
                    <li>Logs Page: try.spectrum</li>
                    <li>Free Trial: login: spectrum, password: spectrum</li>
                </ul>
                <h3>2. Email</h3>
                <p>Remember, logins and passwords can be case-sensitive, so pay attention to those details!</p>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Provider: Intercom</li>
                    <li>Login: skitalest</li>
                    <li>Password: "If I can stop one heart from breaking, I shall not live in vain; If I can ease one life the aching, or cool one pain" (5 91 726 1 252 550 35418 7288 12 84 1 41 5 91 7 1 85 22 9218 5 98 1 61)</li>
                    <li>Security Question: "Your favorite food"</li>
                    <li>Answer: "Pasta"</li>
                    <li>Tech Support: 977-35-55</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>5.1+Interflow: Picture an envelope on fire.</li>
                    <li>5.2+skitalest: Imagine a pair of very, very tall skis. They are the SKI-TALIEST skis you've ever seen.</li>
                    <li>5.3+Password: For long phrases or poems, just use a single, powerful image that represents the entire quote. Here, a broken heart works perfectly. Always choose phrases you know well!</li>
                    <li>5.4+Answer: A simple, steaming plate of pasta.</li>
                    <li>5.5+977−35−55: Link this to your main email image. Picture the burning envelope with a CaSSette + BeeR + eaRRing attached to it.</li>
                </ul>
                <p>A quick note on these long passwords: they are incredibly secure. You could type them in right in front of someone, and they'd never be able to remember the sequence. Pretty cool, right?</p>
                <h4>Now, It's Your Turn: Code and Memorize These!</h4>
                <h5>Email Provider 1: Gmail</h5>
                <ul>
                    <li>Login: firefighter</li>
                    <li>Password: "Twinkle, twinkle, little star, How I wonder what you are." (24148 24148 8228 725 24 4175 422 5)</li>
                    <li>Security Question: "Your favorite food"</li>
                    <li>Answer: "Banana"</li>
                    <li>Tech Support: 745-36-19</li>
                </ul>
                <h5>Email Provider 2: Mail</h5>
                <ul>
                    <li>Login: tarantula</li>
                    <li>Password: "Then the traveler in the dark, Thanks you for your tiny spark;" (221 22 26485 1 22 754)</li>
                    <li>Security Question: "Your favorite food"</li>
                    <li>Answer: "Apple"</li>
                    <li>Tech Support: 725-63-57</li>
                </ul>
              </section>
              <hr/>
              <section id="lesson-53" className="scroll-mt-24">
                <h2>Lesson 53: Websites & Electronic Payments</h2>
                <p>Let's continue building our mental database. As you memorize the following examples, start thinking about your own personal information and how you'll apply these techniques to it. Once you've memorized your own data, you'll have it ready whenever you need it.</p>
                <p>A powerful tip: When you're memorizing different pieces of data, try to practice selective recall. Instead of mentally walking through all your support images one by one, jump directly to the image you need. For example, if you need your "Google Money" account number, you should instantly bring up your image for it (like a wallet with a "G" on it) and see the number attached to it on support image 9.1. Need the password? Jump straight to 9.2. This makes your recall incredibly fast and efficient!</p>
                <p>When creating your own passwords, using lines from poems or phrases you know is a fantastic strategy. If a website gives you a random password, just convert it into alpha codes. Pro-tip: Try using 3-digit alpha codes. This reduces the number of images you need to link together, making the association stronger and simpler.</p>
                <h3>3. Your Own Website</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Site: NeuroAcademy</li>
                    <li>Login: nflow</li>
                    <li>Password: "In the dark blue sky you keep, While you thro' my window peep" (1 22 754 38 74 46)</li>
                    <li>Secure Pages Password: stereo-system (7257720)</li>
                    <li>Chat System Password: popcorn (66051)</li>
                    <li>Tech Support: 974-35-55, 748-10-13</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>8.1+Login: A brain with a letter 'N' on it.</li>
                    <li>8.2+Password: A window (from the phrase).</li>
                    <li>8.3+Secure Pages: A powerful stereo-system.</li>
                    <li>8.4+Chat: A box of popcorn.</li>
                    <li>8.5+974−35−55: CaDaVer + BeeR + eaRRing.</li>
                    <li>8.6+748−10−13: SKuL1 + aNiMal + NiBlick.</li>
                </ul>
                <h3>4. Electronic Payment System: Google Money</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Account: 420027634037</li>
                    <li>Password: "The itsy bitsy spider, Crawled up the water spout" (22 27 327 7675 95487 6 22 425 752)</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>9.1+Account: Your main image is a Wallet with a big "G" for Google. On this wallet, you vividly see your alpha codes for the account number: ViTaMins (420) + MiTSubishi (027) + Pink BeVerage (634) + MoBSter (037).</li>
                    <li>9.2+Password: A friendly (or creepy!) spider.</li>
                </ul>
                <h3>5. Electronic Payment System: WebMoney</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Login: 763487562453</li>
                    <li>Password: A memorable song lyric, "Bring back, bring back, bring back my bonny to me, to me" (3518 394 3518 394 3518 394 0 311 2 0 20).</li>
                    <li>Ruble Account: R874598385746</li>
                    <li>Euro Account: E832956093487</li>
                    <li>Dollar Account: D057438264376</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>10.1+Login: Picture a computer monitor full of money. On that monitor, you've placed your images: SoaPBox (763) + VaLiSe (487) + RePTile (562) + VeRBena (453).</li>
                    <li>10.2+Password: A clear image representing the song lyric.</li>
                    <li>10.3+Ruble Acct: For rubles, your trigger image could be a Mosaic Method. Now, create the scene: A Toy box opens to reveal the Mosaic Method. On that doll, you see GaSKet (874) + FaCeGuard (598) + BuLRush (385) + SKeP (746).</li>
                    <li>10.4+Euro Acct: For Euros, picture the EU flag's circle of stars. The scene: A European flag with its circle of stars, and on those stars are Green BaT (832) + CaRPet (956) + Metal CoBra (093) + VaLiSe (487).</li>
                    <li>10.5+Dollar Acct: For dollars, the Statue of Liberty is a perfect trigger. The scene: A hamburger is sitting next to the Statue of Liberty. Attached to the statue are MaRShmallow (057) + White Balcony (438) + ToPKnot (264) + BeDPost (376).</li>
                </ul>
              </section>
              <hr/>
              <section id="lesson-54" className="scroll-mt-24">
                <h2>Lesson 54: Bank Information</h2>
                <p>Why on earth would you memorize your bank info? Think about it! You need it for online banking, especially if you're using a computer that's not your own. It's also essential for filling out deposit or withdrawal slips. And what if your credit card gets stolen? The fastest way to block it is to call the bank, and you'll need your card number and their phone number ready. It's not just convenient; it's secure. Keeping your PIN written down with your card is a huge risk! By committing this information to memory, you keep it safe and accessible only to you.</p>
                <p>While you're first locking this information into your brain, it's wise to keep a secure digital copy, perhaps on an encrypted disk, just in case.</p>
                <p>A Quick Reminder on Technique: Remember, you can't just connect a string of alpha codes to each other. They need an anchor! Always connect each alpha code to a different part of your main association base image.</p>
                <h3>First Hawaiian Bank Example</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Bank Name: First Hawaiian Bank</li>
                    <li>Account Number: 30101810100000000774</li>
                    <li>Address: PO Box 137020, Honolulu, HI-96801</li>
                    <li>Payment Receiver: Keaston Anthony Redford</li>
                    <li>Receiver Ruble Acct: 78980428964325960073</li>
                    <li>Receiver Euro Acct: 67438705364864258646</li>
                    <li>Receiver Dollar Acct: 65350968756457342449</li>
                    <li>Bank Phone: 938-24-56</li>
                    <li>Branch Address: 2281 Ala Wai Blvd, Honolulu, HI-96815</li>
                    <li>Debit Card No: 5666 8852 8637 7497</li>
                    <li>PIN Code: 7856</li>
                    <li>Expiration: May 2007</li>
                    <li>Internet Bank Login: T12923</li>
                    <li>Internet Bank Password: "Mary had a little lamb; Its fleece was white as snow." (05 27 828 803 27 589 47 7 714)</li>
                    <li>Card Blocking Phone: 723-77-21</li>
                    <li>Card Blocking Password: transistor (2517725)</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>11.1+Bank Name: A palm tree shaped like the number "1".</li>
                    <li>11.2+Acct No.: On a random base image, connect these codes: Bronze Mandarin (301) + MaNGo (018) + aNeMoNe (101) + Lid (visualize the lid covering 8 zeros) + SeeSaW (774).</li>
                    <li>11.3+PO Box: Inky BeaD (137) + MeaTMan (020).</li>
                    <li>11.4+Honolulu: Break it down phonetically: HONey + cOLUmn + LUbrication.</li>
                    <li>11.5+Hawaii Zip: A surf board (for Hawaii) with these images on it: CuPoLa (968) + Nose (01).</li>
                    <li>12.1+Receiver: Break the name into images: (Key + Stone) for Keaston, (ant + horny) for Anthony, and a (red Ford car) for Redford.</li>
                    <li>12.2+Ruble Acct: Use a bottle of vodka as your trigger. On it, you see: SLiCer (789) + Golden MiKe (804) + HeLiCopter (289) + JaWBone (643). For the second half, use another trigger like a bear: ToRCh (259) + PoMMel (600) + SaBre-toothed tiger (73).</li>
                    <li>12.3+Euro Acct: Trigger: the Coliseum. On it: Porcelain SKillet (674) + BouLDer (387) + MaRaBou (053) + JaVeLin (648). Second half trigger: a pica bird: Pink KiTe (642) + FLoPpy-drive (586) + ViPer (46).</li>
                    <li>12.4+Dollar Acct: Trigger: French fries. On them: PooR-Box (653) + aRMChair (509) + PeGaSus (687) + RoPeWay (564). Second half trigger: a limo: Rusty SuBmarine (573) + Varicolored HiWay (424) + WiCket (49).</li>
                    <li>13.1+Phone: CaBLe (938) + ToWel (24) + eaRPiece (56).</li>
                    <li>13.2+Address: A random image holding a Hat (22) + GauNtlet (81). For Ala Wai, picture an ALArm-clock + WAIn. Then your Honolulu image (HONey + COLUmn + LUbrication). Then another random image, a ukulele, holding CuPoLa (968) + NaRcissus (15).</li>
                    <li>14.1+Card: A clear image of your credit card.</li>
                    <li>14.2+Card No. (Part 1): eaRPiece (56) + PaPaya (66) + GeL (88) + FooT (52).</li>
                    <li>14.3+Card No. (Part 2): eLePhant (86) + BeD (37) + SaW (74) + CaSket (97).</li>
                    <li>14.4+PIN: Link it to the bank's main image. The palm tree is holding a DoG (78) + eaRPiece (56).</li>
                    <li>14.5+Expiration: An image for May (like a Civil War Memorial for Memorial Day) and a Deer (07).</li>
                    <li>15.1+Password: A little lamb.</li>
                    <li>15.2+Login: Tornado (T) + NuTCracker (129) + Tablet (23).</li>
                    <li>15.3+Blocking Phone: A big block of ice. On it: STuB (723) + DiSh (77) + HaNd (21).</li>
                    <li>15.4+Blocking Password: A transistor.</li>
                </ul>
              </section>
              <hr/>
              <section id="lesson-55" className="scroll-mt-24">
                <h2>Lesson 55: Practice Challenge - American Savings Bank</h2>
                <p>Alright, time to put your skills to the test. Here is a complete set of information for another bank. Your mission is to go through each piece of data, create your own vivid associations, and lock it all into your memory. This is your personal training session. Let's see what you've got!</p>
                <h3>Code and Memorize This Independently</h3>
                <ul>
                    <li>Bank Name: American Savings Bank</li>
                    <li>Account Number: 30101810200000000593</li>
                    <li>Bank International Code: ASB7707027313</li>
                    <li>Receiver: Andre K Kozlovsky</li>
                    <li>Receiver Account Number: 892838922333</li>
                    <li>Euro Account Number: 21254810200000000115</li>
                    <li>Bank Phone Numbers: 913-29-78, 249-52-96</li>
                    <li>Fax: 913-83-72</li>
                    <li>Address: 414 Launiu St., Honolulu, HI-96745</li>
                    <li>Card Type: Visa Credit Card</li>
                    <li>Card Number: 4884330000749647</li>
                    <li>Pin Code: 1585</li>
                    <li>Expiration Date: January 2006</li>
                    <li>Card Blocking Phone Number: 755-77-77</li>
                    <li>Password: saturn (7251)</li>
                </ul>
              </section>
              <hr/>
              <section id="lesson-56" className="scroll-mt-24">
                <h2>Lesson 56: Your Personal Information</h2>
                <p>Now we're getting into the really practical stuff—the kind of information you need in your day-to-day life. We'll cover everything from your job's address to your passport number. Let's organize your life, one memory at a time.</p>
                <h3>8. Your Job</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Address: 1015 North Cozza #610, Las Vegas NV 99208</li>
                    <li>Phone: 447-34-54</li>
                    <li>Fax: 446-21-56</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>21.1+Job: Start with an image that represents your job. For an office worker, it could be a computer.</li>
                    <li>21.2+Street: aNiMal (10) + NaRcissus (15) for the street number. For North Cozza, maybe a polar bear for North and something like COZY ZAx for Cozza. Then PaNaMa (610) for the suite number.</li>
                    <li>21.3+City: A roulette wheel for Las Vegas. On it, CouCH (992) + Lid (08) for the zip code.</li>
                    <li>21.4+Phone: Wood KiDney (447) + BeaK (34) + RaKe (54).</li>
                    <li>21.5+Fax: Wood WeaPon (446) + HaNd (21) + eaRPiece (56).</li>
                </ul>
                <h3>9. Your Passport Information</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Number: XXY-BO 607345</li>
                    <li>Issued: Las Vegas Nevada 07/28/2003</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>22.1+Passport: A clear image of your passport.</li>
                    <li>22.2+Serial Number: Adult video tape (XXX) where one X is a Y, a BOx, aPple MaShed-potato (607), and a BeaVeR (345).</li>
                    <li>22.3+Issued: A roulette wheel (Las Vegas). A firework (July). HeLmet (28) and Bull (03).</li>
                </ul>
                <h3>10. Your Insurance Policy</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Name: HMAA</li>
                    <li>Number: 999 000 887</li>
                    <li>Policy: 4119</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>23.1+Insurance: A red cross symbol.</li>
                    <li>23.2+Name: HaMmer + Ark(A) + Ark(A).</li>
                    <li>23.3+Number: CoCCyx (999) + Marble MeMorial (000) + GOLD (887).</li>
                    <li>23.4+Policy: KaNgaroo (41) + NeCktie (19).</li>
                </ul>
                <h3>11. Your Driver's License</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Number: H00555436</li>
                    <li>Expires: 09/10/2010</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>24.1+License: A clear image of your driver's license.</li>
                    <li>24.2+Number: Horseshoe (H) + urns (00) + ReFRigerator (555) + Wood BoX (436).</li>
                    <li>24.3+Expiration: A Protractor (September/09), aNiMal (10), and another aNiMal (10).</li>
                </ul>
                <h3>12. License Plates</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Plate Number: HER 236</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>25.1+Car: A perfect image of your car.</li>
                    <li>25.2+Number: A HERon bird and a TeaBoX (236).</li>
                </ul>
                <h3>13. House Pin Code</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>PIN: 549</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>26.1+Door: The image of your front door.</li>
                    <li>26.2+PIN: Fluffy aVoCado (549).</li>
                </ul>
              </section>
              <hr/>
              <section id="lesson-57" className="scroll-mt-24">
                <h2>Lesson 57: Rentals & Communication</h2>
                <p>Let's keep going! This lesson focuses on information you might need when you're out and about, like a movie rental account number or your own contact details. People often don't remember their own phone numbers because they never call themselves. Let's fix that!</p>
                <h3>14. Movie Rental</h3>
                <p>You won't always have your member card with you. Memorizing your account number and password means you're always ready for movie night.</p>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Account Number: 876 273 687</li>
                    <li>Password: table lamp (238 806)</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>27.1+Rental: A classic video tape.</li>
                    <li>27.2+Account: GuiDePost (876) + HouSeBoat (273) + PeGaSus (687).</li>
                    <li>27.3+Password: A glowing table lamp.</li>
                </ul>
                <h3>15. Communication</h3>
                <p>It's time to memorize your own contact information so you can give it out smoothly and confidently anytime, anywhere.</p>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Cell Phone: 808-383-8124</li>
                    <li>Home Phone: 712-238-9299</li>
                    <li>Fax: 712-518-2269</li>
                    <li>Operator (T-Mobile): 974-00-03</li>
                    <li>Emails: nflow@gmail, aws662@webmoney, tarantula@mail</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>28.1+Cell: Your cell phone itself. On it, you see: GiMLet (808) + BuLB (383) + GauNtlet (81) + ToWel (24).</li>
                    <li>28.2+Home: A classic standard phone. On it: SaNTa (712) + TaBLe (238) + CaTerpillar (92) + CoCoa (99).</li>
                    <li>28.3+Fax: A fax machine: SaNTa (712) + FaNG (518) + HaT (22) + JuiCe (69).</li>
                    <li>28.5+Operator: For Cingular, maybe cinnamon + GULI. Then the number: CaDaVer (974) + urns (00) + Bull (03).</li>
                    <li>29.1+nflow@gmail: A brain with a "N" on it next to an envelope with a "G".</li>
                    <li>29.2+aws662@webmoney: An Amazon warrior holding a WoRKbook (454).</li>
                    <li>29.3+tarantula@mail: A tarantula crawling on a mail box.</li>
                </ul>
              </section>
              <hr/>
              <section id="lesson-58" className="scroll-mt-24">
                <h2>Lesson 58: Cards & Passwords</h2>
                <p>In this lesson, we're tackling those pesky numbers on prepaid cards and secret codes for storage units. These are perfect for practicing your NeuroFlow System skills on random, temporary information.</p>
                <h3>16. Prepaid Card for Internet</h3>
                <h4>Information to Memorize (AT&T):</h4>
                <ul>
                    <li>Serial Number: 0081-0360738</li>
                    <li>Key: 7969493929</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>30.1+ATT: Our familiar image: Statue of Liberty on a display.</li>
                    <li>30.2+Serial (Part 1): urns (00) + GauNtlet (81).</li>
                    <li>30.3+Serial (Part 2): Bull (03) + PuMa (60) + SaBLe (738).</li>
                    <li>30.4+Key: SauCe (79) + JuiCe (69) + VoCaBulary (493) + CHoColate (929).</li>
                </ul>
                <h3>17. Prepaid Card for Cell Phone</h3>
                <h4>Information to Memorize (T-Mobile):</h4>
                <ul>
                    <li>Serial Number: 05786547</li>
                    <li>Key: 6846356313</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>31.1+T-Mobile: A phone pierced with a metal "T".</li>
                    <li>31.2+Serial: MaRShmallow (057) + Gold aPRicot (865) + VaSe (47).</li>
                    <li>31.3+Key: PaLm-tree (68) + ViPer (46) + Blue RoPe (356) + BoNBon (313).</li>
                </ul>
                <h3>18. Storage Unit Passwords</h3>
                <p>Here, the name of the unit is your support image!</p>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Fridge: 5578</li>
                    <li>Wallet: 4882</li>
                    <li>Rocket: 5942</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>32.1: An image of a Fridge with the number 5578 clearly attached.</li>
                    <li>32.2: An image of a Wallet with 4882 inside.</li>
                    <li>32.3: An image of a Rocket with 5942 painted on its side.</li>
                </ul>
              </section>
              <hr/>
              <section id="lesson-59" className="scroll-mt-24">
                <h2>Lesson 59: Essential Numbers & Final Tips</h2>
                <p>This is our final lesson in this series! We're going to lock in all those miscellaneous but critical numbers you might need in a pinch, from the bus station's info line to your computer's password.</p>
                <h3>19. Phone Numbers You Might Need</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Bus Station Info: 488-054-0390</li>
                    <li>Airport Info: 155-090-2020</li>
                    <li>Train Station Info: 266-990-9090</li>
                    <li>AAA: 256-950-5035</li>
                    <li>Taxi: 927-251-0856</li>
                    <li>Maps/Directions: 299-621-4268</li>
                    <li>Electric Company: 281-223-2728</li>
                    <li>Gas Company: 264-652-2111</li>
                    <li>Water Company: 808-281-4134</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>33.1+Bus: A bus with these images on its side: WaLLpaper (488) + MaRKer (054) + Bull (03) + Cookie (09).</li>
                    <li>33.2+Airplane: An airplane: iNFRared mouse (155) + Metal CoMputer (090) + HaM (20) + HaM (20).</li>
                    <li>33.3+Train: A train: HiPPopotamus (266) + CaRaMel (950) + FoaM (50) + BeeR (35).</li>
                    <li>33.4+AAA: A tow truck: HaRPoon (256) + CaRaMel (950) + FoaM (50) + BeeR (35).</li>
                    <li>33.5+Taxi: A taxi: CHeSsboard (927) + TouRNiquet (251) + Lid (08) + eaRPiece (56).</li>
                    <li>34.1+Maps: A large map: Huge aCCumulator (299) + PHoeNix (621) + WaTermelon (42) + PaLm-tree (68).</li>
                    <li>34.2+Electric: A light bulb: TaLoN (281) + HoTBed (223) + HeaD (27) + Helmet (28).</li>
                    <li>34.3+Gas: A gas stove: ToPKnot (264) + PoRTmanteau (652) + HaNd (21) + oNioN (11).</li>
                    <li>34.4+Water: A bottle of water: GiMLet (808) + TaLoN (281) + KaNgaroo (41) + BeaK (34).</li>
                </ul>
                <h3>20. Password From Your Computer</h3>
                <p>Using a BIOS password is one of the best ways to secure your computer, especially a laptop. It stops someone from simply resetting things by taking out the motherboard battery.</p>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>BIOS Password: hand bag (21738)</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>35.1+BIOS: Picture some BIO-yogurt being poured into a hand bag (21738).</li>
                </ul>
                <h3>21. User Name and Password</h3>
                <p>This is great for a shared family or work computer.</p>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>Windows User Password: Cellphone (988621)</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>35.2+Windows: The Windows Logo with a Cellphone (988621) sitting on top of it.</li>
                </ul>
                <h3>22. Encrypted Files</h3>
                <h4>Information to Memorize:</h4>
                <ul>
                    <li>File Name: photos</li>
                    <li>Password: apple juice (66869)</li>
                </ul>
                <h4>Your NeuroFlow System Associations:</h4>
                <ul>
                    <li>36.1+Encrypted: An image of a heavy-duty safe.</li>
                    <li>36.2+Photos: Inside the safe is a photo album splashed with apple juice (988621).</li>
                </ul>
                <h3>A Final Word From Your Coach</h3>
                <p>This is the end of our "NFS by Email" course, and I want to congratulate you. You've put in the effort, tackled some complicated and maybe even boring exercises, and shown real dedication. Our team truly appreciates your patience.</p>
                <p>We hope this powerful new skill serves you well in your studies, your work, and your everyday life. As you already know, practice makes perfect, and you have the potential to achieve even greater results. By using The NeuroFlow System, you will keep developing your brain and keep it in perfect shape for years to come.</p>
                <p>Remember, any skill gets rusty if it's not used—whether it's dancing, sports, or playing an instrument. Your memory skill is no different. Keep your phenomenal memory in good shape. There are many people in the world, but only you have this incredible ability now!</p>
                <p>Keep practicing, stay curious, and enjoy the amazing power of your newly trained mind.</p>
                <p>Good luck!</p>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
    
    