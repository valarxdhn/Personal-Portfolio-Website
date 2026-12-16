import Link from "next/link";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

/** @typedef {import("@/data/projects").Project} Project */
/** @param {{ project: Project, previous?: Project, next?: Project }} props */
export default function ProjectCard({ project, previous, next }) {
  const { slug, title, shortTitle } = project;
  const name = shortTitle || title;
  return (
    <article id={slug} data-stop={slug} className="island-landing" tabIndex={-1}
      aria-labelledby={`name-${slug}`}>
      <div className="island-copy">
        <h2 id={`name-${slug}`} data-long={name.length > 22 ? "" : undefined}>{name}</h2>
        <p className="island-summary">{project.highlight}</p>
        <ul className="island-stack" aria-label="Technologies">
          {project.technologies.slice(0, 3).map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <a href={`/projects/${slug}`} className="island-entry" aria-label={`View details for ${name}`}>
          View details <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <nav className="island-nav" aria-label={`Navigate from ${name}`}>
        <Link href="/#projects"><ArrowLeft size={17} aria-hidden="true" /> Back to portfolio</Link>
        <div>
          {previous && (
            <a href={`#${previous.slug}`} aria-label={`Previous island, ${previous.shortTitle}`}
              title={previous.shortTitle}><ArrowUp size={18} aria-hidden="true" /></a>
          )}
          {next && (
            <a href={`#${next.slug}`} aria-label={`Next island, ${next.shortTitle}`}
              title={next.shortTitle}><span>Next island</span><ArrowDown size={18} aria-hidden="true" /></a>
          )}
        </div>
      </nav>
    </article>
  );
}
