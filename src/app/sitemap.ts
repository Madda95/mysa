import { massaggi, SITE_URL } from "@/const";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...massaggi.map(({ slug }) => ({ url: `${SITE_URL}/massaggi/${slug}`, priority: 0.8 })),
    { url: `${SITE_URL}/privacy-policy`, priority: 0.2 },
  ];
}
