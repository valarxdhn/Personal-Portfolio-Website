import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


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
    "EcoGene Watch", "SkillGraph", "Mithya AI", "Sustainable Bharat",
    "Dynamic Train ETA",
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
    icon: "/images/icon-48.png",
    shortcut: "/images/icon-48.png",
    apple: "/images/apple-180.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html:
          "try{if(localStorage.getItem('portfolio-theme')==='night')document.documentElement.dataset.night=''}catch{}" +
          "if(location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){document.documentElement.dataset.opening='';setTimeout(()=>document.documentElement.removeAttribute('data-opening'),4800)}"
        }} />
      </head>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative" }}>
        <a href="#content" className="skip">Skip to content</a>

        <Navbar />
        <main id="content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
