"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Typewriter } from "react-simple-typewriter";
import Image from "next/image";
import { Sparkles } from "@/components/ui/Sparkles";

export function Hero() {
  return (
    <Section className="min-h-screen flex items-center justify-center pt-32 pb-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-20 bg-background" />
      <div className="absolute top-0 left-0 right-0 h-[500px] -z-10 bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f640,transparent)] dark:bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f620,transparent)]" />

      {/* Animated Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-40 -right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -z-10"
      />

      {/* Sparkles Effect - Antigravity Multicolors */}
      <Sparkles
        colors={['#4285F4', '#EA4335', '#FBBC05', '#34A853']}
        count={100}
        className="z-0 opacity-70"
      />

      <div className="container mx-auto px-4 z-10 relative flex flex-col items-center text-center">

        {/* Avatar - Top Center */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="relative mb-8 group"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/30 transition-all duration-500" />

          <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-background shadow-2xl overflow-hidden">
            <Image
              src="/profile.jpeg"
              alt="Manoj Kumar Reddy"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-2 right-2 bg-background/80 backdrop-blur-md border border-border px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 shadow-sm"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Available
          </motion.div>
        </motion.div>

        {/* Text Content */}
        <div className="max-w-3xl space-y-6">
          {/* Simple Color Headline */}
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold font-heading tracking-tight leading-tight">
            Hello, I'm <span className="text-primary">Manoj Kumar Reddy Bora</span>.
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground font-light">
            A <span className="font-semibold text-foreground">Software Developer</span> specializing in <span className="font-semibold text-foreground">React (Next.js)</span>.
          </p>

          <div className="h-8 md:h-10 text-lg md:text-xl text-primary font-medium">
            <Typewriter
              words={['Building scalable web apps.', 'Crafting modern user interfaces.', 'Solving complex problems.']}
              loop={0}
              cursor
              cursorStyle='_'
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={2000}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap gap-4 justify-center items-center">
          <Button size="lg" className="h-12 px-8 rounded-full text-base shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all" asChild>
            <Link href="#contact">
              Contact me here <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button size="lg" variant="outline" className="h-12 px-8 rounded-full text-base bg-background/50 backdrop-blur-sm hover:bg-background/80" asChild>
            <Link href="/resume.pdf" target="_blank">
              Download CV <Download className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <div className="flex gap-3 ml-2">
            {/* Real Icon Styles */}
            <Button size="icon" variant="outline" className="h-12 w-12 rounded-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors" asChild>
              <Link href="https://linkedin.com" target="_blank" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </Link>
            </Button>
            <Button size="icon" variant="outline" className="h-12 w-12 rounded-full border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black" asChild>
              <Link href="https://github.com" target="_blank" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
