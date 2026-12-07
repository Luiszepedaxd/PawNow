import type { MetadataRoute } from "next";
import { getAllDogs } from "@/data/dogs";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    ...getAllDogs().map((dog) => ({
      url: `${base}/lomitos/${dog.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
