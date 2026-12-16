import { ArrowUp } from "lucide-react";
import { personalData } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-bottom">
        <small>&copy; {new Date().getFullYear()} {personalData.name}</small>
        <a href="#content">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
