import Image from "next/image";
import {
  ArrowRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  MapPin,
  Award,
  Cpu,
} from "lucide-react";
import Button from "@/components/Button";
import SearchLab from "@/components/SearchLab";
import HeroCard from "@/components/HeroCard";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import SkillCard from "@/components/SkillCard";
import ResearchCard from "@/components/ResearchCard";
import CertificatesSection from "@/components/CertificatesSection";
import ContactForm from "@/components/ContactForm";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
  SubtleParallax,
} from "@/components/MotionPrimitives";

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
    <>
      {/* ===================================================================
          1. HERO / HOME SECTION
          Projected trefoil knot
          =================================================================== */}
      <section id="home" className="aural-hero-section">



        <div className="container aural-hero-container">
          <div className="aural-hero-grid">
            {/* Left Column: Greeting, Identity & Primary Actions */}
            <div className="aural-hero-lead">
              <p className="aural-hero-greeting">Mangaluru · India</p>
              <h1 className="aural-hero-name">{personalData.name}</h1>
              <p className="aural-hero-headline">{personalData.headline}</p>

              <p className="aural-hero-intro">
                {personalData.introduction}
              </p>

              {/* Action Controls */}
              <div className="aural-hero-actions">
                <Button href="#projects" variant="primary">
                  <span>Explore Projects</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Button>

                <Button
                  href={personalData.resumeUrl} download
                  variant="secondary"
                  title="Download resume (PDF)"
                >
                  <FileDown size={15} aria-hidden="true" />
                  <span>Download Resume</span>
                </Button>

                {/* Social Connectors */}
                <div className="hero-social-group">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="hero-social-link"
                    title="GitHub: valarxdhn"
                  >
                    <Github size={17} aria-hidden="true" />
                  </a>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="hero-social-link"
                    title="LinkedIn: dhanushmk14"
                  >
                    <Linkedin size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Computational scene */}
            <HeroCard />
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. ABOUT ME SECTION
          Unified Profile: 4:5 Portrait Card with Subtle Desktop Parallax, Metrics, CTAs
          =================================================================== */}
      <section id="about" className="section" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <RevealSection>
            <SectionHeading
              eyebrow="01 // BACKGROUND"
              title="About Me"
              subtitle="Academic background and project contributions."
              align="left"
            />
          </RevealSection>

          <RevealSection delay={0.06}>
            <div className="about-bio-grid">
              {/* Left: 4:5 Vertical Portrait Container with Subtle Desktop Parallax */}
              <div>
                <SubtleParallax offset={15}>
                  <div className="about-portrait-card">
                    <Image
                      src={personalData.profileImage}
                      alt={personalData.profileImageAlt}
                      fill
                      priority
                      sizes="(max-width: 768px) 280px, 300px"
                      className="about-portrait-img"
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(11, 15, 23, 0.75) 0%, rgba(11, 15, 23, 0) 40%)",
                        pointerEvents: "none",
                      }}
                      aria-hidden="true"
                    />
                  </div>
                </SubtleParallax>
              </div>

              {/* Right: Bio Narrative & Scannable Indicators */}
              <div>
                <h3 style={{ fontSize: "var(--text-xl)", fontWeight: 700, marginBottom: "var(--space-1)", color: "var(--text-primary)" }}>
                  {personalData.name}
                </h3>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--accent)", fontWeight: 600, marginBottom: "var(--space-4)" }}>
                  {personalData.headline}
                </p>

                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "var(--space-4)" }}>
                  B.E. in Computer Science and Engineering at{" "}
                  <strong style={{ color: "var(--text-primary)" }}>
                    Sahyadri College of Engineering and Management
                  </strong>{" "}
                  in Mangalore, Karnataka, with a first-year CGPA of{" "}
                  <strong style={{ color: "var(--text-primary)" }}>8.85 / 10.0</strong>.
                </p>

                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "var(--space-5)" }}>
                  Mithya AI is a personal chatbot project. Other project contributions focus on implementing code, including work on EcoGene Watch, a team project presented at the college Demo Day.
                </p>

                {/* Three Compact Metric Pills */}
                <div className="about-metrics-row">
                  <div className="about-metric-pill" title="First-Year Cumulative Grade Point Average">
                    <GraduationCap size={13} color="var(--accent)" aria-hidden="true" />
                    <span>8.85 CGPA</span>
                  </div>

                  <div className="about-metric-pill" title="IJIRT Publication & ICRICS 2026 Presentation">
                    <Award size={13} color="var(--accent)" aria-hidden="true" />
                    <span>1 Publication · 1 Conference Presentation</span>
                  </div>

                  <div className="about-metric-pill" title="Technical Focus Areas">
                    <Cpu size={13} color="var(--accent)" aria-hidden="true" />
                    <span>Backend &amp; Applied ML</span>
                  </div>
                </div>

                {/* Secondary CTAs */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-3)" }}>
                  <Button href="#projects" variant="primary" className="about-cta-btn-primary">
                    <span>View Projects</span>
                    <ArrowRight size={15} className="about-btn-arrow" aria-hidden="true" />
                  </Button>

                  <Button
                    href={personalData.resumeUrl} download
                    variant="secondary"
                    className="about-cta-btn-secondary"
                    title="Download resume (PDF)"
                  >
                    <FileDown size={15} className="about-btn-download-icon" aria-hidden="true" />
                    <span>Download Resume</span>
                  </Button>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ===================================================================
          3. EDUCATION & ACADEMIC STANDING SECTION
          Verified Records with StaggerGrid Cascading Entrances
          =================================================================== */}
      <section id="education" className="section" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <RevealSection>
            <SectionHeading
              eyebrow="02 // 2025–2029"
              title="My Engineering Journey"
              subtitle="From programming fundamentals to research and independent projects."
              align="left"
            />
            <ol className="journey">
              <li><strong>2025 · Starting my degree</strong><p>B.E. studies began with programming fundamentals and problem solving.</p></li>
              <li><strong>2026 · Research and presentation</strong><p><a href="#research">Research &amp; Publications</a> includes an IJIRT paper and a separate international conference presentation.</p></li>
              <li><strong>Second year · Building and testing</strong><p>Ongoing independent development on SkillGraph explores how AI can support computer science learning.</p></li>
              <li><strong>Future learning goals</strong><p>Practise data structures, algorithms and problem solving. Strengthen backend development and database design. Explore AI application development and architecture choices that make software more reliable and scalable.</p></li>
            </ol>
          </RevealSection>

          <RevealSection delay={0.06}>
            <div
              className="card"
              style={{
                padding: "var(--space-6) var(--space-8)",
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
              }}
            >
              <StaggerGrid staggerDelay={0.08}>
                {educationData.map((item, idx) => (
                  <StaggerItem key={item.id}>
                    {idx > 0 && <div className="academic-divider" />}

                    <div className="academic-entry">
                      {/* Top Row: Institution Name & Status Badge */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          flexWrap: "wrap",
                          gap: "var(--space-2)",
                          marginBottom: "var(--space-2)",
                        }}
                      >
                        <div>
                          <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, margin: 0, color: "var(--text-primary)" }}>
                            {item.institution}
                          </h3>
                          <p style={{ fontSize: "var(--text-sm)", color: "var(--accent)", fontWeight: 500, margin: "2px 0 0 0" }}>
                            {item.degree} {item.field && `• ${item.field}`}
                          </p>
                        </div>

                        {/* Status Indicator */}
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "0.25rem 0.65rem",
                            borderRadius: "var(--radius-full)",
                            fontSize: "11px",
                            fontFamily: "var(--font-mono)",
                            fontWeight: 600,
                            backgroundColor: item.current ? "rgba(16, 185, 129, 0.08)" : "var(--bg-tertiary)",
                            border: item.current ? "1px solid rgba(16, 185, 129, 0.3)" : "1px solid var(--border)",
                            color: item.current ? "var(--status-success)" : "var(--text-muted)",
                          }}
                        >
                          {item.current && (
                            <span
                              style={{
                                width: "6px",
                                height: "6px",
                                borderRadius: "50%",
                                backgroundColor: "var(--status-success)",
                                boxShadow: "0 0 6px var(--status-success)",
                              }}
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.statusBadge}</span>
                        </span>
                      </div>

                      {/* Academic Score Pill */}
                      <div style={{ margin: "var(--space-2) 0 var(--space-3) 0" }}>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "0.25rem 0.65rem",
                            backgroundColor: "var(--bg-tertiary)",
                            border: "1px solid var(--border)",
                            borderRadius: "var(--radius-sm)",
                            fontSize: "11px",
                            fontFamily: "var(--font-mono)",
                            fontWeight: 600,
                            color: "var(--text-primary)",
                          }}
                        >
                          {item.cgpa ? `First-Year CGPA: ${item.cgpa}` : `${item.scoreLabel}: ${item.score}`}
                        </span>
                      </div>

                      {/* Metadata Row */}
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", margin: 0, fontFamily: "var(--font-mono)" }}>
                        Location: {item.location} • Status: {item.status}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ===================================================================
          4. CORE TECHNICAL STACK SECTION
          Skills and examples
          =================================================================== */}
      <section id="skills" className="section" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <RevealSection>
            <SectionHeading
              eyebrow="03 // LEARNING"
              title="Technical Skills"
              subtitle="Tools used in projects, current study areas and experiments."
              align="left"
            />
          </RevealSection>

          <StaggerGrid
            staggerDelay={0.08}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "var(--space-6)",
            }}
          >
            {skillCategories.map((category, idx) => (
              <StaggerItem key={category.name}>
                <SkillCard category={category} index={idx} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ===================================================================
          5. FEATURED PROJECTS SECTION
          Featured work and project archive
          =================================================================== */}
      <section id="projects" className="section" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <RevealSection>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                marginBottom: "var(--space-8)",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <div>
                <span className="section-eyebrow">04 // SELECTED WORK</span>
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">
                  Five projects in public data, education, sustainability, AI and transport.
                </p>
              </div>
            </div>
          </RevealSection>

          <div className="work-grid showcase">
            {projectsData.slice(0, 5).map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <details className="work-archive">
            <summary>Earlier projects ({projectsData.length - 5})</summary>
            <div className="work-grid">
              {projectsData.slice(5).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </details>
          <SearchLab />
        </div>
      </section>

      {/* ===================================================================
          6. RESEARCH & PUBLICATIONS SECTION
          IJIRT Peer-Reviewed Journal Article & ICRICS 2026 Conference Presentation
          =================================================================== */}
      <section id="research" className="section" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <RevealSection>
            <SectionHeading
              eyebrow="05 // ACADEMIC RESEARCH"
              title="Research & Publications"
              subtitle="Journal publication and international conference presentation."
              align="left"
            />
          </RevealSection>

          <StaggerGrid staggerDelay={0.1} style={{ display: "grid", gap: "var(--space-6)", maxWidth: "860px" }}>
            <StaggerItem>
              <ResearchCard paper={publishedPaper} />
            </StaggerItem>
            <StaggerItem>
              <ResearchCard paper={conferencePresentation} isConference />
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* ===================================================================
          7. CERTIFICATIONS & ACHIEVEMENTS SECTION
          Interactive Modals, Categorized Credentials, and Uncompromising Verification
          =================================================================== */}
      <RevealSection>
        <CertificatesSection />
      </RevealSection>

      {/* ===================================================================
          8. CONTACT SECTION
          Direct Transmission: Direct Email, Location, Status & Functional Form
          =================================================================== */}
      <section id="contact" className="section">
        <div className="container">
          <RevealSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                gap: "var(--space-10)",
                alignItems: "flex-start",
              }}
            >
              {/* Left Column: Direct Inquiries Information */}
              <div>
                <span className="section-eyebrow">07 // CONTACT</span>
                <h2 className="section-title">Contact &amp; Collaboration</h2>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "var(--space-6)" }}>
                  For internship opportunities, project collaborations or research discussions, use the form or email below.
                </p>

                <div style={{ display: "grid", gap: "var(--space-4)", fontSize: "var(--text-sm)", marginBottom: "var(--space-6)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "32px",
                        height: "32px",
                        borderRadius: "var(--radius-sm)",
                        backgroundColor: "var(--bg-secondary)",
                        border: "1px solid var(--border)",
                        color: "var(--accent)",
                      }}
                    >
                      <Mail size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <span style={{ display: "block", fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Email</span>
                      <a href="mailto:dhanushmk95@gmail.com" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                        dhanushmk95@gmail.com
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "32px",
                        height: "32px",
                        borderRadius: "var(--radius-sm)",
                        backgroundColor: "var(--bg-secondary)",
                        border: "1px solid var(--border)",
                        color: "var(--accent)",
                      }}
                    >
                      <MapPin size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <span style={{ display: "block", fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Location</span>
                      <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{personalData.location}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "32px",
                        height: "32px",
                        borderRadius: "var(--radius-sm)",
                        backgroundColor: "var(--bg-secondary)",
                        border: "1px solid var(--border)",
                        color: "var(--accent)",
                      }}
                    >
                      <GraduationCap size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <span style={{ display: "block", fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Institution</span>
                      <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{personalData.college}</span>
                    </div>
                  </div>
                </div>

                {/* Status indicator */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "0.4rem 0.8rem",
                    borderRadius: "var(--radius-full)",
                    backgroundColor: "rgba(16, 185, 129, 0.08)",
                    border: "1px solid rgba(16, 185, 129, 0.28)",
                    fontSize: "12px",
                    color: "var(--status-success)",
                    fontWeight: 600,
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      backgroundColor: "var(--status-success)",
                      boxShadow: "0 0 8px var(--status-success)",
                    }}
                    aria-hidden="true"
                  />
                  <span>Interested in internship opportunities</span>
                </div>
              </div>

              {/* Right Column: Functional Contact Form */}
              <div>
                <ContactForm isConfigured={Boolean(process.env.CONTACT_EMAIL_API_KEY)} />
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
