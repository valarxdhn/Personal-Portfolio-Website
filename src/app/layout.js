import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata = {
  metadataBase: new URL("https://personal-portfolio-website-self-ten.vercel.app"),
  title: "Dhanush | Computer Science Engineering Student | Aspiring Software Developer",
  description:
    "Second-year B.E. Computer Science and Engineering student at Sahyadri College of Engineering and Management (2025–2029). Exploring software development, problem solving and AI through academic, independent and personal projects.",
  keywords: [
    "Dhanush",
    "Computer Science Engineering",
    "Sahyadri College",
    "Aspiring Software Developer",
    "EcoGene Watch", "SkillGraph", "Mithya AI", "ROUTELESS", "Sustainable Bharat",
    "Dynamic Train ETA",
    "VoltCharge",
    "CampusLoop",
    "IJIRT Research",
    "Mangalore",
  ],
  authors: [{ name: "Dhanush" }],
  creator: "Dhanush",
  openGraph: {
    title: "Dhanush | Computer Science Engineering Student | Aspiring Software Developer",
    description:
      "Second-year B.E. Computer Science and Engineering student at Sahyadri College of Engineering and Management (2025–2029). Exploring software development, problem solving and AI through academic, independent and personal projects.",
    url: "https://personal-portfolio-website-self-ten.vercel.app",
    siteName: "Dhanush Portfolio",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative" }}>

        {/* Lenis Smooth Inertial Scrolling Provider */}
        <SmoothScrollProvider>
          {/* Top Fixed Cyan Scroll Progress Indicator */}
          <ScrollProgress />

          <a href="#content" className="skip">Skip to content</a>

          {/* High-priority Interactive Foreground Layer */}
          <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", minHeight: "100vh", flex: 1 }}>
            <Navbar />
            <main id="content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              {children}
            </main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
