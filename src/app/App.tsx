import { Navigation } from "@/app/components/Navigation";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { Skills } from "@/app/components/Skills";
import { Experience } from "@/app/components/Experience";
import { Projects } from "@/app/components/Projects";
import { Education } from "@/app/components/Education";
import { AIInnovation } from "@/app/components/AIInnovation";
import { Contact } from "@/app/components/Contact";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <AIInnovation />
      <Contact />
    </div>
  );
}
