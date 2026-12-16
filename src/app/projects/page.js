import "../flight.css";
import "../islands.css";
import ProjectCard from "@/components/ui/ProjectCard";
import { projectsData } from "@/data/projects";

export const metadata = {
  title: "Project islands | Dhanush",
  description: "Explore Dhanush’s software projects, each on its own floating island.",
  alternates: { canonical: "/projects" },
};

export default function ProjectIslands() {
  return (
    <div data-tour="projects">
      <h1 className="islands-title">Project islands</h1>
      {projectsData.map((project, index) => (
        <ProjectCard key={project.slug} project={project}
          previous={projectsData[index - 1]} next={projectsData[index + 1]} />
      ))}
    </div>
  );
}
