import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" data-stop="projects" aria-labelledby="project-hub" className="island-landing">
      <div className="island-copy">
        <h2 id="project-hub">Projects</h2>
        <ul className="featured-work">
          {projectsData.filter(project => project.featured).map(project => (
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
        <Link className="island-entry" href="/projects">
          Explore all projects <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
