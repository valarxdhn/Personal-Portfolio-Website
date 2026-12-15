import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project }) {
  const { title, slug, status, description, technologies, githubUrl, demoUrl } = project;
  return (
    <article className="work-card">
      <span>{status}</span>
      <h3><Link href={`/projects/${slug}`}>{title}</Link></h3>
      <p>{description}</p>
      {project.flow && <p className="work-insight">{project.challenge}</p>}
      <small><strong>Contribution</strong> · {project.contribution}<br />{technologies.join(" · ")}</small>
      <footer>
        <Link href={`/projects/${slug}`} aria-label={`Read about ${title}`}>Case study →</Link>
        {githubUrl && <a href={githubUrl} aria-label={`${title} on GitHub`}>GitHub ↗</a>}
        {demoUrl && <a href={demoUrl} aria-label={`Open ${title}`}>Project link <ArrowUpRight size={14} aria-hidden="true" /></a>}
      </footer>
    </article>
  );
}
