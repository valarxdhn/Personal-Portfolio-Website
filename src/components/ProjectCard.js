import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project }) {
  const { title, slug, status, description, technologies, githubUrl, demoUrl } = project;
  return (
    <div className="work-copy">
      <h3>{demoUrl ? <a href={`/projects/${slug}`}>{title}</a> : title}</h3>
      {status && <span className="project-status">{status}</span>}
      <p>{description}</p>
      <small><strong>Contribution</strong> · {project.contribution}<br />{technologies.join(" · ")}</small>
      {(demoUrl || githubUrl) && (
        <footer>
          {demoUrl && (
            <a href={demoUrl} aria-label={`View project: ${title} live demo`}>
              View project <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} aria-label={`GitHub repository for ${title}`}>
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </footer>
      )}
    </div>
  );
}
