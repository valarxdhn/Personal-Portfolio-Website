import "./flight.css";
import Image from "next/image";
import { ArrowRight, Mail, Github, Linkedin, ArrowDown } from "lucide-react";

import SkyScene from "@/components/sky/SkyScene";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import SkillCard from "@/components/SkillCard";
import ResearchCard from "@/components/ResearchCard";
import CertificatesSection from "@/components/CertificatesSection";
import ContactForm from "@/components/ContactForm";

import { personalData } from "@/data/personal";
import { educationData } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { projectsData } from "@/data/projects";
import { publishedPaper, conferencePresentation } from "@/data/research";
import { socialLinks } from "@/data/social";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Dhanush | Computer Science Engineering Student | Aspiring Software Developer",
  description:
    personalData.introduction,
};

export default function SinglePagePortfolio() {
  const githubUrl = socialLinks.find((s) => s.name === "GitHub")?.url || "https://github.com/valarxdhn";
  const linkedinUrl = socialLinks.find((s) => s.name === "LinkedIn")?.url || "https://linkedin.com/in/dhanushmk14";

  return (
    <div className="flight">
      <SkyScene />
      <section id="home" tabIndex={-1} data-stop="home" aria-labelledby="hero-title" className="sky-home">
        <div className="sky-stage">

          <div className="sky-copy">
            <p className="sky-location">{personalData.location}</p>
            <h1 id="hero-title">{personalData.name}</h1>
            <p className="sky-role">{personalData.role}</p>
            <div className="sky-actions">
              <a href="#projects">Explore Projects <ArrowRight aria-hidden="true" size={17} /></a>
              <a href="#resume-request">Request a Resume <Mail aria-hidden="true" size={16} /></a>
            </div>
          </div>
          <div className="sky-foot">
            <a href="#about"><ArrowDown aria-hidden="true" size={17} /> Scroll to explore</a>
            <div>
              <a href={githubUrl} aria-label="GitHub Profile"><Github aria-hidden="true" size={19} /></a>
              <a href={linkedinUrl} aria-label="LinkedIn Profile"><Linkedin aria-hidden="true" size={19} /></a>
            </div>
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
            <p>I’m interested in backend development and applied machine learning. My research explores how schools can identify students at risk of dropping out.</p>
          </div>
        </div>
      </section>

      <section id="education" data-stop="education" className="chapter">
        <div className="folio">
          <SectionHeading title="Education" />
          <ol className="journey">
            {educationData.map(item => (
              <li key={item.id}>
                <strong>{item.institution}</strong>
                <p>{item.current ? `${personalData.degree} · ${item.period}` : item.degree}</p>
                <p>{item.cgpa ? `${item.cgpaLabel} · ${item.cgpa}` : `${item.scoreLabel} · ${item.score}`}</p>
              </li>
            ))}
          </ol>
          <CertificatesSection />
        </div>
      </section>

      <section id="projects" aria-label="Projects">
        {projectsData.map((project,index) => (
          <article key={project.slug} data-stop={project.slug} className="chapter">
            <div className="folio">
              {index === 0 && <h2 className="atlas-title">Projects</h2>}
              <ProjectCard project={project} />
            </div>
          </article>
        ))}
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

      <section id="contact" data-stop="contact" className="chapter">
        <div className="folio">
          <div>
            <SectionHeading title="Contact" />
            <p>{personalData.location}</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
