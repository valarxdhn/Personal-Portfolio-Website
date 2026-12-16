import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personalData } from "@/data/personal";
import { socialLinks } from "@/data/social";

const networks = { GitHub: Github, LinkedIn: Linkedin };

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} data-stop="home" aria-labelledby="hero-title" className="sky-home">
      <div className="sky-copy">
        <div className="hero-identity">
          <Image priority src={personalData.profileImage} alt="" width={96} height={96} />
          <h1 id="hero-title">{personalData.name}</h1>
        </div>
        <p className="sky-role">{personalData.role}</p>
        <p className="hero-college">{personalData.college}</p>
        <p className="hero-location"><MapPin size={15} aria-hidden="true" />{personalData.location}</p>
        <div className="sky-actions">
          <a href="#projects">View projects <ArrowRight aria-hidden="true" size={17} /></a>
          <a href="#resume-request"><Mail aria-hidden="true" size={16} />Request a résumé</a>
        </div>
        <div className="hero-social">
          {socialLinks.map(({ name, url, isAvailable }) => {
            const Icon = networks[name];
            return Icon && isAvailable ? (
              <a key={name} href={url} aria-label={name} title={name}>
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </a>
            ) : null;
          })}
        </div>
      </div>
    </section>
  );
}
