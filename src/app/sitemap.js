import { projectsData } from "@/data/projects";

export default function sitemap() {
  const baseUrl = "https://personal-portfolio-website-self-ten.vercel.app";

  const routes = [
    "",
    "/about",
    "/projects",
    ...projectsData.map(({ slug }) => `/projects/${slug}`),
    "/experience",
    "/skills",
    "/achievements",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/projects") ? 0.8 : 0.7,
  }));
}
