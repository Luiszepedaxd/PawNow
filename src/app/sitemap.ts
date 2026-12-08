import type { MetadataRoute } from "next";
import { getAllDogs } from "@/data/dogs";
import { rescuers } from "@/data/rescuers";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/demo`, changeFrequency: "monthly" as const, priority: 0.6 },
    ...rescuers.map((rescuer) => ({
      url: `${base}/rescatistas/${rescuer.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...getAllDogs().map((dog) => ({
      url: `${base}/lomitos/${dog.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
