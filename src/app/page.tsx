import { PortfolioShell } from "@/components/PortfolioShell";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Architecture } from "@/components/Architecture";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Capabilities } from "@/components/Capabilities";
import { DeveloperHub } from "@/components/DeveloperHub";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <PortfolioShell>
      <div className="relative min-h-screen bg-[#05070e]">
        <ScrollProgress />
        <BackgroundEffects />
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Architecture />
            <Skills />
            <Projects />
            <Capabilities />
            <DeveloperHub />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </PortfolioShell>
  );
}
