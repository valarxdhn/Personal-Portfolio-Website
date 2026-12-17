import "./flight.css";
import "./chapters.css";
import "./islands.css";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Research from "@/components/sections/Research";
import Education from "@/components/sections/Education";
import CertificatesSection from "@/components/sections/CertificatesSection";
import Contact from "@/components/sections/Contact";
import { personalData } from "@/data/personal";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Dhanush | Computer Science Student | Web Projects & Research",
  description: personalData.introduction,
};

export default function SinglePagePortfolio() {
  return (
    <div data-tour="home">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Research />
      <CertificatesSection />
      <Contact />
    </div>
  );
}
