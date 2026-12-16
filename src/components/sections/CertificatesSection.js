import CertificateCard from "@/components/ui/CertificateCard";
import { certificatesData } from "@/data/certificates";

export default function CertificatesSection() {
  return (
    <details className="credentials" id="achievements">
      <summary>Certificates and activities ({certificatesData.length})</summary>
      <p>I competed in the Aerophilia Prompt Battle with Team Ideators in May 2026.</p>
      <div className="credential-list">
        {certificatesData.map(certificate => (
          <CertificateCard key={certificate.id} certificate={certificate} />
        ))}
      </div>
    </details>
  );
}
