import type { MetadataRoute } from "next";

const SITE_URL = "https://modern-portfolio-sigma-one.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/work",
    "/testimonials",
    "/contact",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  return routes;
}
