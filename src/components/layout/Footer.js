import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personalData } from "@/data/personal";
import { socialLinks } from "@/data/social";

const icons = { Github, Linkedin, Mail };

export default function Footer() {
  return (
    <footer className="site-footer">
      <svg className="footer-horizon" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" opacity=".25" d="M0 22 42 34 76 30 112 43 160 20 185 27 204 22 270 47 311 41 376 56 439 37 475 39 509 30 586 51 632 42 684 56 777 31 807 36 885 12 921 26 940 24 990 43 1060 21 1094 30 1142 14 1200 35V100H0Z"/>
        <path fill="currentColor" opacity=".52" d="M0 44 56 24 81 35 100 34 173 57 242 38 269 43 284 41 356 65 421 55 499 68 530 61 618 71 710 47 747 53 815 36 878 52 921 46 969 57 1055 40 1093 44 1162 23 1200 18V100H0Z"/>
        <path fill="var(--ridge)" d="M0 35 52 47 87 44 156 63 190 61 242 74 301 65 350 72 404 70 481 81 578 76 658 84 763 67 803 70 877 60 929 68 987 56 1023 58 1084 41 1120 48 1200 29V100H0Z"/>
      </svg>
      <div className="container footer-bottom">
        <small>&copy; {new Date().getFullYear()} {personalData.name}</small>
        <nav aria-label="Social and email links">
          {socialLinks.map(({ name, icon, url, isAvailable }) => {
            const Icon = icons[icon];
            if (!isAvailable || !Icon) return null;
            return (
              <a key={name} href={url} aria-label={name} title={name}>
                <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
              </a>
            );
          })}
        </nav>
        <a href="#content">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
