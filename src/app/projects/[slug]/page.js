import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  Code2,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { projectsData } from "@/data/projects";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }) {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.shortTitle} | Projects | Dhanush`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.description, url: `/projects/${project.slug}`, type: "article" },
  };
}

export default function ProjectDetailPage({ params }) {
  const project = projectsData.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const next = projectsData[(projectsData.indexOf(project) + 1) % projectsData.length];

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: "860px" }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: "var(--space-6)" }}>
          <Link
            prefetch={false}
            href={`/projects#${project.slug}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              minHeight: "44px",
              fontSize: "var(--text-sm)",
              color: "var(--text-muted)",
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to project island</span>
          </Link>
        </div>

        {/* Project Header */}
        <div style={{ marginBottom: "var(--space-8)" }}>
          <h1
            style={{
              fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "var(--space-3)",
            }}
          >
            {project.title}
          </h1>
          {project.status && <p className="project-status">{project.status}</p>}

        </div>

        <p className="case-lead">{project.description}</p>
        {(project.githubUrl || project.demoUrl) && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "var(--space-3)",
              padding: "var(--space-4)",
              backgroundColor: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              marginBottom: "var(--space-8)",
            }}
          >
            {project.githubUrl && (
              <Button href={project.githubUrl} isExternal variant="primary" size="sm">
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </Button>
            )}

            {project.demoUrl && (
              <Button href={project.demoUrl} isExternal variant="secondary" size="sm">
                <ExternalLink size={14} aria-hidden="true" />
                <span>Live demo</span>
              </Button>
            )}
          </div>
        )}

        {project.preview && <Image className="case-preview" src={`/images/${project.slug}.jpg`} alt={project.preview} width={1200} height={750} sizes="(max-width: 860px) 94vw, 820px" />}
        {project.flow && <section className="project-note">
          <h2>How it works</h2>
          <ol className="flow">{project.flow.map(step => <li key={step}>{step}</li>)}</ol>
          <p>{project.implementation}</p>
        </section>}
        <section className="project-note">
          <h2>Project scope</h2>
          {project.contribution && <p>{project.contribution}</p>}
          <p>{project.limit}</p>
        </section>

        {/* Technologies */}
        <section
          style={{
            padding: "var(--space-5)",
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            marginBottom: "var(--space-10)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-3)" }}>
            <Code2 size={16} color="var(--accent)" aria-hidden="true" />
            <h2 style={{ fontSize: "var(--text-sm)", fontWeight: 700, margin: 0 }}>
              Technologies
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            {project.technologies.map((t) => (
              <span key={t} className="badge">
                {t}
              </span>
            ))}
          </div>
        </section>
        <nav className="case-links" aria-label="Continue exploring">
          <Link href="/#projects"><ArrowLeft size={16} aria-hidden="true" /> Featured work</Link>
          <Link href={`/projects/${next.slug}`}>Next · {next.shortTitle} <ArrowRight size={16} aria-hidden="true" /></Link>
        </nav>
      </div>
    </div>
  );
}
