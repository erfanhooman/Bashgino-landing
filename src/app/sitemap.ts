import { MetadataRoute } from "next";
import { MARKETING_URL } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = MARKETING_URL || "https://bashgino.ir";
  const now = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/privacy/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
