"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/section";

export function Hero() {
  return (
    <Section className="min-h-screen flex items-center pt-20">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-primary font-medium tracking-wide">Hi, I'm</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mt-2 mb-6">
            Manoj Kumar <span className="text-muted-foreground">Reddy</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            Junior Software Developer specializing in building{" "}
            <span className="text-foreground font-medium">secure</span>,{" "}
            <span className="text-foreground font-medium">scalable</span> web applications 
            with React, Next.js, and AWS.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="group" asChild>
              <Link href="#projects">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/resume.pdf" target="_blank"> {/* Placeholder for resume */}
                Download Resume
                <Download className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
