"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Credflexi",
    description: "A scalable Next.js application integrated with AWS Amplify. Implemented secure authentication with Cognito and built GraphQL APIs using AppSync backed by DynamoDB.",
    tags: ["Next.js", "AWS Amplify", "Cognito", "AppSync", "DynamoDB"],
    links: { demo: "#", github: "#" } // Placeholder links
  },
  {
    title: "Dentsu Prism — OTT OLV Platform",
    description: "Multi-tenant OTT campaign automation platform. Frontend built with Next.js 15, Refine, and shadcn/ui. Backend services using NestJS, Prisma, and PostgreSQL.",
    tags: ["Next.js 15", "NestJS", "PostgreSQL", "Keycloak", "Docker"],
    links: { demo: "#", github: "#" }
  },
  {
    title: "Water and Soil Health Monitoring System",
    description: "IoT-based agricultural monitoring system with real-time data transmission. Granted a patent for the innovative design and implementation.",
    tags: ["IoT", "Embedded Systems", "C Programming"],
    links: { demo: "#", github: "#" }
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function Projects() {
  return (
    <Section id="projects" className="bg-muted/30">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold font-heading mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-[700px] mx-auto text-lg">
            A selection of projects that demonstrate my technical expertise and problem-solving abilities.
          </p>
        </motion.div>
      </div>

      <div
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="flex flex-col h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-primary/10 group bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <FolderGit2 className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-base mb-6 leading-relaxed">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section >
  );
}
