"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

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

export function Projects() {
  return (
    <Section id="projects" className="bg-muted/50">
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <h2 className="text-3xl font-bold font-heading">Featured Projects</h2>
        <p className="text-muted-foreground max-w-[900px]">
          Here are some of the key projects I've worked on, ranging from full-stack web applications to IoT solutions.
        </p>
      </div>
      <div className="grid gap-6 mt-12 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Card key={index} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription className="text-base mb-4">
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
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm" asChild>
                <Link href={project.links.github} target="_blank">
                  <Github className="mr-2 h-4 w-4" />
                  Code
                </Link>
              </Button>
               <Button size="sm" asChild>
                <Link href={project.links.demo} target="_blank">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Demo
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
