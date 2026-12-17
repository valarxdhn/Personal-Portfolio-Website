import "./globals.css";
import SkyScene from "@/components/layout/SkyScene";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";


export const metadata = {
  metadataBase: new URL("https://personal-portfolio-website-self-ten.vercel.app"),
  title: "Dhanush | Computer Science Student | Web Projects & Research",
  description:
    "Explore Dhanush’s software projects, including SkillGraph and EcoGene Watch, research on student dropout risk, and Java certifications from Infosys Springboard.",
  keywords: [
    "Dhanush",
    "Computer Science Engineering",
    "Sahyadri College",
    "Java", "Web Development",
    "EcoGene Watch", "SkillGraph", "Mithya AI", "Sustainable Bharat",
    "CampusLoop",
    "IJIRT Research",
    "Mangalore",
  ],
  authors: [{ name: "Dhanush" }],
  creator: "Dhanush",
  openGraph: {
    title: "Dhanush | Computer Science Student | Web Projects & Research",
    description:
      "Explore Dhanush’s software projects, including SkillGraph and EcoGene Watch, research on student dropout risk, and Java certifications from Infosys Springboard.",
    url: "https://personal-portfolio-website-self-ten.vercel.app",
    siteName: "Dhanush Portfolio",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/portfolio-share.jpg", width: 1200, height: 630, alt: "Dhanush’s software portfolio" }],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/portrait.svg",
    shortcut: "/images/icon-48.png",
    apple: "/images/apple-180.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="font" href="/fonts/inter.woff2" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" href="/fonts/playfair-display.woff2" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html:
          "try{if(localStorage.getItem('portfolio-theme')==='night')document.documentElement.dataset.night=''}catch{}"
        }} />
      </head>
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative" }}>
        <a href="#content" className="skip">Skip to content</a>

        <Navbar />
        <main id="content" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <SkyScene>{children}</SkyScene>
        </main>
        <Footer />
      </body>
    </html>
  );
}
