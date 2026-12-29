import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { caseStudies, caseStudyPath } from "@/data/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1
    },
    ...caseStudies.map((s) => ({
      url: `${SITE_URL}${caseStudyPath(s.id)}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.8
    }))
  ];
}
