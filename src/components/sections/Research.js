import SectionHeading from "@/components/ui/SectionHeading";
import ResearchCard from "@/components/ui/ResearchCard";
import { publishedPaper, conferencePresentation } from "@/data/research";

export default function Research() {
  return (
    <section id="research" data-stop="research" className="chapter">
      <div className="folio">
        <SectionHeading title="Research & Publications" />
        <ResearchCard paper={publishedPaper} conference={conferencePresentation} />
      </div>
    </section>
  );
}
