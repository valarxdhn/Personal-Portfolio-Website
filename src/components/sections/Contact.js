import SectionHeading from "@/components/ui/SectionHeading";
import CopyEmail from "@/components/ui/CopyEmail";
import ContactForm from "./ContactForm";
import { personalData } from "@/data/personal";

export default function Contact() {
  return (
    <section id="contact" data-stop="contact" className="chapter">
      <div className="folio">
        <div>
          <SectionHeading title="Contact" />
          <div className="contact-meta">
            <p>{personalData.location}</p>
            <CopyEmail email={personalData.email} />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
