"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUp, Menu, Moon, Sun, X } from "lucide-react";

import { personalData } from "@/data/personal";

// React 18 forwards inert as an HTML attribute when given an empty string.
/** @type {Record<string, string>} */
const closedDrawerAttributes = { inert: "" };

const navSections = [
  { id: "about", name: "About", href: "#about" },
  { id: "education", name: "Education", href: "#education" },
  { id: "skills", name: "Skills", href: "#skills" },
  { id: "projects", name: "Projects", href: "#projects" },
  { id: "research", name: "Research", href: "#research" },
  { id: "achievements", name: "Certifications", href: "#achievements" },
  { id: "contact", name: "Contact", href: "#contact" },
];

const readTheme = () => document.documentElement.hasAttribute("data-night");
const defaultTheme = () => false;

function subscribeTheme(notify) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-night"] });
  function restore() {
    try {
      document.documentElement.toggleAttribute("data-night", localStorage.getItem("portfolio-theme") === "night");
    } catch {
      // Preserve the in-memory choice when storage is blocked.
    }
  }
  window.addEventListener("pageshow", restore);
  window.addEventListener("storage", restore);
  return () => {
    observer.disconnect();
    window.removeEventListener("pageshow", restore);
    window.removeEventListener("storage", restore);
  };
}

function ThemeToggle() {
  const night = useSyncExternalStore(subscribeTheme, readTheme, defaultTheme);

  function toggle() {
    const next = document.documentElement.toggleAttribute("data-night");
    try {
      localStorage.setItem("portfolio-theme", next ? "night" : "day");
    } catch {
      // The toggle still works for this page when storage is restricted.
    }
  }

  return (
    <button type="button" className="theme-toggle" aria-label="Night mode"
      aria-pressed={night} title={night ? "Switch to day mode" : "Switch to night mode"}
      onClick={toggle}>
      <Moon size={19} aria-hidden="true" />
      <Sun size={20} aria-hidden="true" />
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const header = useRef(null);
  const menuButton = useRef(null);
  const progress = useRef(null);
  const backToTop = useRef(null);

  useEffect(() => {
    const sections = navSections.map(item => document.getElementById(item.id)).filter(Boolean);
    let lastSection, offsets, bottom, educationTop, footerTop;
    const footer = document.querySelector("body > footer");
    const bar = header.current;
    let pivot = Math.max(0, window.scrollY);
    bar.removeAttribute("data-hidden");
    function updateSection() {
      // Clamp rubber-band scrolling. A short downward threshold filters touch jitter.
      const position = Math.max(0, Math.min(window.scrollY, bottom + 2));
      if (mobileMenuOpen || position <= 0 || position < pivot) {
        bar.removeAttribute("data-hidden");
        pivot = position;
      } else if (position - pivot >= 12) {
        bar.setAttribute("data-hidden", "");
        pivot = position;
      } else if (bar.hasAttribute("data-hidden")) {
        pivot = position;
      }
      // A route commit can detach the home controls before scroll cleanup.
      if (pathname !== "/" || !progress.current || !backToTop.current) return;
      const y = window.scrollY;
      const fraction = Math.max(0, Math.min(1, y / Math.max(1, bottom + 2)));
      progress.current.style.transform = `scaleX(${fraction})`;
      // Hand off to the existing footer control once it enters view.
      const showTop = !mobileMenuOpen && y >= educationTop && y < footerTop;
      if (backToTop.current.hidden === showTop) backToTop.current.hidden = !showTop;
      let current;
      for (let i = 0; i < offsets.length; i++) {
        if (offsets[i] > y + Math.max(100, window.innerHeight * .35)) break;
        current = sections[i];
      }
      const atEnd = window.scrollY >= bottom;
      const next = atEnd ? "contact" : current?.id || "home";
      if (next !== lastSection) {
        lastSection = next;
        setActiveSection(next);
      }
    }
    function measure() {
      offsets = sections.map(section => section.getBoundingClientRect().top + window.scrollY);
      bottom = document.documentElement.scrollHeight - window.innerHeight - 2;
      const education = sections.findIndex(section => section.id === "education");
      educationTop = education < 0 ? Infinity : offsets[education] - 66;
      footerTop = footer ? footer.getBoundingClientRect().top + window.scrollY - window.innerHeight : Infinity;
      updateSection();
    }
    const sizes = new ResizeObserver(measure);
    sections.forEach(section => sizes.observe(section));
    sizes.observe(document.body);
    measure();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", measure);
    };
  }, [pathname, mobileMenuOpen]);

  function handleNavClick() {
    setMobileMenuOpen(false);
  }

  // Close mobile drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    if (!mobileMenuOpen) return;
    const close = event => {
      if (!menuButton.current?.closest("header")?.contains(event.target)) setMobileMenuOpen(false);
    };
    const desktop = matchMedia("(min-width: 960px)");
    const reset = () => setMobileMenuOpen(false);
    desktop.addEventListener("change", reset);
    window.addEventListener("hashchange", reset);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", reset);
      window.removeEventListener("hashchange", reset);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [mobileMenuOpen]);

  const NavLink = pathname === "/" ? "a" : Link;

  function sectionLinks() {
    return navSections.map(({ id, name, href }) => {
      const current = pathname === "/"
        ? activeSection === id
        : (pathname === "/projects" || pathname.startsWith("/projects/")) && id === "projects";
      return (
        <NavLink key={id} className="nav-section-link"
          href={pathname === "/" ? href : `/${href}`}
          onClick={handleNavClick}
          aria-current={current ? "location" : undefined}>
          {name}
        </NavLink>
      );
    });
  }

  return (
    <>
    <header ref={header} className="sky-nav" data-open={mobileMenuOpen || undefined}
      data-hero={pathname === "/" && activeSection === "home" ? "" : undefined}>
      <div className="container">
        <NavLink className="nav-brand" href={pathname === "/" ? "#home" : "/#home"}
          onClick={handleNavClick} aria-label={personalData.name + " - Home"}>
          <Image src={personalData.logoImage || "/images/portrait.svg"}
            alt="" width={30} height={30} unoptimized={pathname === "/"} priority />
          {pathname !== "/" && <span>{personalData.name}</span>}
        </NavLink>
        <nav className="desktop-nav" aria-label="Main Navigation">
          {sectionLinks()}
        </nav>
        <ThemeToggle />
        <button type="button" ref={menuButton} className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(open => !open)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-links">
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-links" aria-label="Mobile" className="mobile-drawer-menu"
        {...(!mobileMenuOpen && closedDrawerAttributes)}>
        {sectionLinks()}
      </nav>
    </header>
    {pathname === "/" && (
      <>
        <span ref={progress} className="reading-progress" aria-hidden="true" />
        <a ref={backToTop} href="#home" hidden className="back-to-top"
          aria-label="Back to top" title="Back to top">
          <ArrowUp size={20} aria-hidden="true" />
        </a>
      </>
    )}
    </>
  );
}
