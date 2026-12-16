import { projectsData } from "@/data/projects";

/** @param {{ category: import("@/data/skills").SkillCategory }} props */
export default function SkillCard({ category }) {
  const examples = projectsData.filter(project => category.projects.includes(project.slug));
  return (
    <article className="study">
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      <ul>{category.skills.map(({name})=><li key={name}>{name}</li>)}</ul>
      {examples.length > 0 && (
        <div>
          {examples.map(project => (
            <a key={project.slug} href={`/projects/${project.slug}`}>{project.shortTitle} →</a>
          ))}
        </div>
      )}
    </article>
  );
}
