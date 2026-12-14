import type { MetadataRoute } from "next";

import { publicUrl, siteOrigin } from "@/lib/site-url";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // Only advertise a sitemap when an origin is configured; a relative
    // `Sitemap:` line is ignored by crawlers and would look like an error.
    sitemap: siteOrigin() ? publicUrl("/sitemap.xml") : undefined,
  };
}
