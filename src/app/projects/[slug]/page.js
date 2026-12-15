import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Code2,
} from "lucide-react";
import Button from "@/components/Button";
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

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: "860px" }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: "var(--space-6)" }}>
          <Link
            href="/#projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "var(--text-xs)",
              color: "var(--text-muted)",
              fontWeight: 500,
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Project Header */}
        <div style={{ marginBottom: "var(--space-8)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
            <span className="badge badge-accent">{project.status || "In Development"}</span>
          </div>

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


        </div>

        {/* Real Links Bar (if available) */}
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
                <span>Source Code Repository</span>
              </Button>
            )}

            {project.demoUrl && (
              <Button href={project.demoUrl} isExternal variant="secondary" size="sm">
                <ExternalLink size={14} aria-hidden="true" />
                <span>Open project</span>
              </Button>
            )}
          </div>
        )}

        <p className="case-lead">{project.description}</p>
        {project.flow && <section className="project-note">
          <h2>How it works</h2>
          <ol className="flow">{project.flow.map(step => <li key={step}>{step}</li>)}</ol>
          <p>{project.implementation}</p>
        </section>}
        {[
          ["Design question", project.challenge],
          ["Contribution", project.contribution],
          ["Project implementation", !project.flow && project.implementation],
          ["Learning takeaway", project.lesson],
          ["Limitations and open questions", project.limit],
          ["Possible next step", project.next],
        ].filter(([,body]) => body).map(([heading, body]) => (
          <section className="project-note" key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}

        {/* Confirmed Technologies */}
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
              Project technologies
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

        {/* Back Link */}
        <div>
          <Button href="/projects" variant="secondary" size="sm">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Return to All Projects</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
