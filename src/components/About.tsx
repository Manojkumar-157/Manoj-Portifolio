"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Cloud } from "lucide-react";
import { motion } from "framer-motion";

const skills = {
  web: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Node.js", "REST APIs"],
  cloud: ["AWS Amplify", "Cognito", "AppSync", "DynamoDB", "Git", "GitHub", "Dbeaver"],
  other: ["VS Code", "Postman", "Figma", "Docker", "Agile"]
};

export function About() {
  return (
    <Section id="about" className="bg-muted/50">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold font-heading">About Me</h2>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="prose dark:prose-invert"
          >
            <p className="text-lg text-muted-foreground">
              I am a passionate Junior Software Developer with a strong foundation in building secure, scalable web applications. 
              My journey started with a fascination for how things work on the web, leading me to specialize in the modern JavaScript stack.
            </p>
            <p className="text-lg text-muted-foreground">
              Currently, I work at CompileInfy Pvt Ltd, where I develop performance-optimized applications using Next.js and AWS services. 
              I thrive in collaborative environments and am always eager to learn new technologies to solve complex problems.
            </p>
          </motion.div>
        </div>

        <div className="flex-1 w-full grid gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Code className="h-5 w-5 text-primary" />
                Web Technologies
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.web.map((skill) => (
                <span key={skill} className="bg-secondary text-secondary-foreground text-sm font-medium px-2.5 py-0.5 rounded-md">
                  {skill}
                </span>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Cloud className="h-5 w-5 text-primary" />
                Cloud & Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.cloud.map((skill) => (
                <span key={skill} className="bg-secondary text-secondary-foreground text-sm font-medium px-2.5 py-0.5 rounded-md">
                  {skill}
                </span>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </Section>
  );
}
