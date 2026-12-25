import { MotionConfig } from "@/components/Motion";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import CommandPalette from "@/components/CommandPalette";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Interests from "@/components/Interests";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Strengths from "@/components/Strengths";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only z-[80] rounded-lg bg-elevated px-4 py-2 text-sm text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <CommandPalette />
      <main className="relative">
        <Hero />
        <Stats />
        <Marquee />
        <About />
        <Skills />
        <Interests />
        <Projects />
        <Education />
        <Certifications />
        <Strengths />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
