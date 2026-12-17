import SectionHeading from "@/components/ui/SectionHeading";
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
            <a href={`mailto:${personalData.email}`}>{personalData.email}</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
