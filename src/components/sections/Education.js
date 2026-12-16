import EducationTimeline from "./EducationTimeline";
import CertificatesSection from "./CertificatesSection";

export default function Education() {
  return (
    <section id="education" data-stop="education" className="chapter">
      <div className="folio">
        <EducationTimeline />
        <CertificatesSection />
      </div>
    </section>
  );
}
