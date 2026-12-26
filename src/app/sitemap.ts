import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";
import { projects } from "@/content/projects";
import { articles } from "@/content/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map(([p]) => p), "/cv", ...projects.map((p) => `/projects/${p.slug}`), ...articles.map((a) => `/blog/${a.slug}`)]
    .map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
