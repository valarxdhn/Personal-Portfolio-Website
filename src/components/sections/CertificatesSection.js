import CertificateCard from "@/components/ui/CertificateCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { certificatesData } from "@/data/certificates";

const coursework = certificatesData.filter(item => ["Technical Certifications", "Programming & Development"].includes(item.category));
const events = certificatesData.filter(item => !coursework.includes(item));

export default function CertificatesSection() {
  return (
    <section id="achievements" data-stop="achievements" className="chapter">
      <div className="folio credentials">
        <SectionHeading title="Certifications & Achievements" />
        <h3>Programming credentials</h3>
        <div className="credential-list">
          {coursework.map(item => <CertificateCard key={item.id} certificate={item} />)}
        </div>
        <h3>Presentations & competitions</h3>
        <div className="credential-list">
          {events.map(item => <CertificateCard key={item.id} certificate={item} />)}
        </div>
      </div>
    </section>
  );
}
