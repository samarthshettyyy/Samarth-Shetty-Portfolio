import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.map((p) => `/projects/${p.slug}`)].map((p) => ({ url: `${profile.siteUrl}${p}` }));
}
