import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/contact";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...["about", "careers", "privacy", "terms"].map((page) => ({ url: `${SITE_URL}/${page}`, priority: 0.5 })),
  ];
}