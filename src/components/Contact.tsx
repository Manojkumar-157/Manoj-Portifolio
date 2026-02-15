"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Linkedin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <Section id="contact" className="relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 transform -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold font-heading mb-4">Get in Touch</h2>
          <p className="text-muted-foreground max-w-[600px] text-lg">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <Card className="h-full border-primary/10 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl">Contact Information</CardTitle>
              <CardDescription className="text-base mt-2">
                Feel free to reach out through any of these channels. I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 mt-4">
              <a href="mailto:b.manojkumar157@gmail.com" className="flex items-center space-x-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Mail className="h-6 w-6" />
                </div>
                <span className="text-lg">b.manojkumar157@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/bora-manoj-kumar-reddy" target="_blank" className="flex items-center space-x-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Linkedin className="h-6 w-6" />
                </div>
                <span className="text-lg">linkedin.com/in/bora-manoj-kumar-reddy</span>
              </a>
              <a href="tel:7995365668" className="flex items-center space-x-4 text-muted-foreground hover:text-primary transition-colors group">
                <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Phone className="h-6 w-6" />
                </div>
                <span className="text-lg">+91 7995365668</span>
              </a>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-primary/10 bg-card/50 backdrop-blur-sm h-full">
            <CardHeader>
              <CardTitle className="text-2xl">Send a Message</CardTitle>
              <CardDescription>
                I'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
                    <Input id="name" placeholder="John Doe" className="bg-background/50 border-input" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                    <Input id="email" type="email" placeholder="john@example.com" className="bg-background/50 border-input" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Message</label>
                  <Textarea id="message" placeholder="Hello..." className="min-h-[150px] bg-background/50 border-input resize-y" />
                </div>
                <Button type="submit" className="w-full h-11 text-base shadow-lg shadow-primary/20">
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
