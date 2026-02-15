"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, Building2, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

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
    <Section id="experience" className="relative">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold font-heading mb-2">Work Experience</h2>
          <p className="text-muted-foreground">My professional journey and career milestones</p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8 relative">
        {/* Vertical line for timeline effect */}
        <div className="absolute left-[28px] md:left-1/2 top-4 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block transform -translate-x-1/2" />
        <div className="absolute left-[19px] top-4 bottom-0 w-px bg-border md:hidden" />

        {experience.map((job, index) => (
          <div key={index} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

            {/* Timeline dot */}
            <div className="absolute left-[11px] md:left-1/2 top-8 w-4 h-4 rounded-full bg-background border-4 border-primary z-10 transform md:-translate-x-1/2 shadow-lg shadow-primary/20" />

            {/* Date for Desktop */}
            <div className={`hidden md:flex w-1/2 items-start pt-7 ${index % 2 === 0 ? 'justify-start pl-8' : 'justify-end pr-8'}`}>
              <span className="text-sm font-mono text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full border border-border">
                {job.period}
              </span>
            </div>

            {/* Content Card */}
            <motion.div
              className="flex-1 md:w-1/2 pl-10 md:pl-0"
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:border-primary/50 transition-colors group">
                <div className="h-1 w-full bg-gradient-to-r from-primary/50 to-transparent group-hover:from-primary group-hover:to-primary/50 transition-all" />
                <CardHeader>
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                      {job.role}
                    </CardTitle>
                    <div className="md:hidden text-xs font-mono text-muted-foreground mb-2">
                      {job.period}
                    </div>
                    <CardDescription className="flex items-center gap-2 text-base">
                      <Building2 className="h-4 w-4 text-primary" />
                      <span className="font-medium text-foreground">{job.company}</span>
                      <span className="text-muted-foreground">• {job.location}</span>
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {job.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span key={t} className="inline-flex items-center rounded-md border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-semibold text-primary/80 transition-colors">
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
}
