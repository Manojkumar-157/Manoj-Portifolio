import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between relative">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Publications />
      <Contact />
      <footer className="w-full py-6 text-center text-sm text-muted-foreground border-t bg-background/50 backdrop-blur-sm">
        <p>© {new Date().getFullYear()} Manoj Kumar Reddy. All rights reserved.</p>
      </footer>
    </main>
  );
}
