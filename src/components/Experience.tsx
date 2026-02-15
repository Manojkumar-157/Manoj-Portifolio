"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, Building2 } from "lucide-react";

const experience = [
  {
    role: "Junior Software Developer",
    company: "CompileInfy Pvt Ltd",
    location: "Hyderabad, Telangana",
    period: "July 2025 – Present",
    description: [
      "Developing and maintaining scalable web applications using React.js and Next.js.",
      "Integrating secure authentication, APIs, and cloud services.",
      "Collaborating with cross-functional teams to improve system reliability and performance."
    ],
    tech: ["Next.js", "React", "AWS"]
  },
  {
    role: "Junior Developer (Intern)",
    company: "CompileInfy Pvt Ltd",
    location: "Hyderabad, Telangana",
    period: "Jan 2025 – June 2025",
    description: [
      "Completed a 5-month internship and transitioned to a full-time role based on performance.",
      "Worked on debugging, feature enhancements, and code optimization.",
      "Gained hands-on experience in full-stack development workflows."
    ],
    tech: ["JavaScript", "React", "Debugging"]
  },
  {
    role: "Graduate Engineer Trainee",
    company: "Brandix",
    location: "Visakhapatnam, Andhra Pradesh",
    period: "June 2024 – Aug 2024",
    description: [
      "Gained practical exposure to industrial automation and engineering operations."
    ],
    tech: ["Automation", "Engineering"]
  }
];

export function Experience() {
  return (
    <Section id="experience">
      <h2 className="text-3xl font-bold font-heading mb-12 text-center">Work Experience</h2>
      <div className="max-w-3xl mx-auto space-y-8 relative">
        {/* Vertical line for timeline effect */}
        <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border hidden md:block" />
        
        {experience.map((job, index) => (
          <div key={index} className="relative md:pl-16">
            {/* Timeline dot */}
            <div className="absolute left-6 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" />
            
            <Card className="border-l-4 border-l-primary md:border-l-border">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <CardTitle className="text-xl font-bold">{job.role}</CardTitle>
                  <div className="flex items-center text-sm text-muted-foreground gap-1">
                    <Calendar className="h-4 w-4" />
                    {job.period}
                  </div>
                </div>
                <CardDescription className="flex items-center gap-1 text-base">
                  <Building2 className="h-4 w-4" />
                  {job.company} • {job.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-outside ml-4 space-y-1 text-muted-foreground mb-4">
                  {job.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {/* Inline badge style since Badge component isn't created yet */}
                  {job.tech.map((t) => (
                    <span key={t} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </Section>
  );
}
