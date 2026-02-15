"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Cloud, Terminal, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const skills = {
  web: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Node.js", "REST APIs"],
  cloud: ["AWS Amplify", "Cognito", "AppSync", "DynamoDB", "Git", "GitHub", "Dbeaver"],
  tools: ["VS Code", "Postman", "Figma", "Docker", "Agile"] // Renamed 'other' to 'tools' for better clarity
};

export function About() {
  return (
    <Section id="about" className="bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="flex-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold font-heading mb-6 flex items-center gap-3">
              About Me
              <div className="h-1 w-20 bg-primary rounded-full mt-1" />
            </h2>
            <div className="prose dark:prose-invert text-lg text-muted-foreground leading-relaxed space-y-4">
              <p>
                I am a passionate <span className="text-foreground font-medium">Junior Software Developer</span> with a strong foundation in building secure, scalable web applications.
                My journey started with a fascination for how things work on the web, leading me to specialize in the modern JavaScript stack.
              </p>
              <p>
                Currently, I work at <span className="text-foreground font-medium">CompileInfy Pvt Ltd</span>, where I develop performance-optimized applications using Next.js and AWS services.
                I thrive in collaborative environments and am always eager to learn new technologies to solve complex problems.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 w-full grid gap-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="hover:shadow-md transition-shadow border-primary/20">
              <CardHeader className="pb-3 border-b border-border/50 bg-card/50">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                    <Code className="h-5 w-5" />
                  </div>
                  Web Technologies
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 flex flex-wrap gap-2">
                {skills.web.map((skill) => (
                  <span key={skill} className="bg-background border border-border text-foreground/80 text-sm font-medium px-3 py-1 rounded-md hover:border-primary/50 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="hover:shadow-md transition-shadow border-primary/20">
              <CardHeader className="pb-3 border-b border-border/50 bg-card/50">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                    <Cloud className="h-5 w-5" />
                  </div>
                  Cloud & Database
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 flex flex-wrap gap-2">
                {skills.cloud.map((skill) => (
                  <span key={skill} className="bg-background border border-border text-foreground/80 text-sm font-medium px-3 py-1 rounded-md hover:border-primary/50 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="hover:shadow-md transition-shadow border-primary/20">
              <CardHeader className="pb-3 border-b border-border/50 bg-card/50">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
                    <Terminal className="h-5 w-5" />
                  </div>
                  Tools & Others
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <span key={skill} className="bg-background border border-border text-foreground/80 text-sm font-medium px-3 py-1 rounded-md hover:border-primary/50 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
