import "./flight.css";
import "./chapters.css";
import "./islands.css";
import Image from "next/image";
import { ArrowRight, MapPin, Mail, Github, Linkedin } from "lucide-react";

import { projectsData } from "@/data/projects";
import SkyScene from "@/components/sky/SkyScene";
import SectionHeading from "@/components/SectionHeading";
import SkillCard from "@/components/SkillCard";
import ResearchCard from "@/components/ResearchCard";
import CertificatesSection from "@/components/CertificatesSection";
import CopyEmail from "@/components/CopyEmail";
import ContactForm from "@/components/ContactForm";

import { personalData } from "@/data/personal";
import EducationTimeline from "@/components/EducationTimeline";
import { skillCategories } from "@/data/skills";
import { publishedPaper, conferencePresentation } from "@/data/research";
import { socialLinks } from "@/data/social";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Dhanush | Computer Science Engineering Student | Aspiring Software Developer",
  description:
    personalData.introduction,
};

export default function SinglePagePortfolio() {
  const networks = { GitHub: Github, LinkedIn: Linkedin };

  return (
    <div className="flight">
      <SkyScene />
      <section id="home" tabIndex={-1} data-stop="home" aria-labelledby="hero-title" className="sky-home">
        <div className="sky-copy">
          <div className="hero-identity">
            <Image priority src={personalData.profileImage} alt="" width={96} height={96} />
            <h1 id="hero-title">{personalData.name}</h1>
          </div>
          <p className="sky-role">{personalData.role}</p>
          <p className="hero-college">{personalData.college}</p>
          <p className="hero-location"><MapPin size={15} aria-hidden="true" />{personalData.location}</p>
          <div className="sky-actions">
            <a href="#projects">View projects <ArrowRight aria-hidden="true" size={17} /></a>
            <a href="#resume-request"><Mail aria-hidden="true" size={16} />Request a résumé</a>
          </div>
          <div className="hero-social">
            {socialLinks.map(({ name, url, isAvailable }) => {
              const Icon = networks[name];
              return Icon && isAvailable ? (
                <a key={name} href={url} aria-label={name} title={name}>
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </section>

      <section id="about" data-stop="about" className="chapter">
        <div className="folio bio">
          <Image src={personalData.profileImage} alt={personalData.profileImageAlt}
            className="about-portrait-card" width={240} height={300} sizes="(max-width: 640px) 128px, 240px" />
          <div>
            <SectionHeading title="About" />
            <p>I’m a second-year Computer Science and Engineering student at {personalData.college}.</p>
            <p>I build web applications with React and Next.js. My recent projects explore how students can step through algorithms and how residents can check water quality near them.</p>
          </div>
        </div>
      </section>

      <section id="projects" data-stop="projects" aria-labelledby="project-hub" className="island-landing">
        <div className="island-copy">
          <h2 id="project-hub">Projects</h2>
          <ul className="featured-work">
            {projectsData.filter(project => project.highlight).map(project => (
              <li key={project.slug}>
                <a href={`/projects/${project.slug}`}>
                  <span>
                    <strong>{project.shortTitle}</strong>
                    <span>{project.highlight}</span>
                  </span>
                  <ArrowRight size={19} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a className="island-entry" href="/projects">
            Explore all projects <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="skills" data-stop="skills" className="chapter">
        <div className="folio">
          <SectionHeading title="Skills" />
          <div className="skill-columns">
            {skillCategories.map(category => <SkillCard key={category.name} category={category} />)}
          </div>
        </div>
      </section>

      <section id="research" data-stop="research" className="chapter">
        <div className="folio">
          <SectionHeading title="Research" />
          <ResearchCard paper={publishedPaper} conference={conferencePresentation} />
        </div>
      </section>

      <section id="education" data-stop="education" className="chapter">
        <div className="folio">
          <EducationTimeline />
          <CertificatesSection />
        </div>
      </section>

      <section id="contact" data-stop="contact" className="chapter">
        <div className="folio">
          <div>
            <SectionHeading title="Contact" />
            <div className="contact-meta">
              <p>{personalData.location}</p>
              <CopyEmail email={personalData.email} />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
