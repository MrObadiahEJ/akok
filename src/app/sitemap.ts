import type { MetadataRoute } from "next";

import { sitemapEntries } from "@/content/indexable";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(new Date());
}
