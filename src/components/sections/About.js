import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { personalData } from "@/data/personal";

export default function About() {
  return (
    <section id="about" data-stop="about" className="chapter">
      <div className="folio bio">
        <Image src={personalData.profileImage} alt={personalData.profileImageAlt}
          className="about-portrait-card" width={240} height={300} sizes="(max-width: 640px) 128px, 240px" />
        <div>
          <SectionHeading title="About Me" />
          <p>I’m {personalData.name}, a second-year Computer Science and Engineering student at {personalData.college} in {personalData.location}.</p>
          <p>I enjoy figuring out how things work. When something puzzles me, I like to break it down into smaller questions. My favorite part is getting to the point where I can explain it to someone else in a few simple words.</p>
        </div>
      </div>
    </section>
  );
}
