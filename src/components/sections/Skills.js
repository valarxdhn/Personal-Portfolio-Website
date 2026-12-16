import SectionHeading from "@/components/ui/SectionHeading";
import SkillCard from "@/components/ui/SkillCard";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" data-stop="skills" className="chapter">
      <div className="folio">
        <SectionHeading title="Skills" />
        <div className="skill-columns">
          {skillCategories.map(category => <SkillCard key={category.name} category={category} />)}
        </div>
      </div>
    </section>
  );
}
