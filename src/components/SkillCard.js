import Link from "next/link";

const examples = [
  [["SkillGraph", "skillgraph"], ["EcoGene Watch", "ecogene-watch"]],
  [],
  [["Mithya AI", "mithya-ai"], ["ROUTELESS", "routeless"]],
];

export default function SkillCard({category, index}) {
  return (
    <article className="study">
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      <ul>{category.skills.map(({name})=><li key={name}>{name}</li>)}</ul>
      <div>{examples[index]?.map(([name,slug])=>(
        <Link key={slug} href={`/projects/${slug}`}>{name} →</Link>
      ))}</div>
    </article>
  );
}
