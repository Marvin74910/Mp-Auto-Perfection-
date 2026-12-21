import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/prestations-automobile", priority: 0.9, changeFrequency: "monthly" },
  { path: "/prestations-mobilier", priority: 0.9, changeFrequency: "monthly" },
  { path: "/nettoyage-canape-a-domicile-annecy", priority: 0.9, changeFrequency: "monthly" },
  { path: "/zones-intervention", priority: 0.8, changeFrequency: "monthly" },
  { path: "/realisations", priority: 0.7, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/qui-suis-je", priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: site.lastUpdated,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
