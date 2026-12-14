import { routes } from "@/content/site";
import { localizedPublicUrl, siteOrigin } from "@/lib/site-url";

/**
 * `WebSite` structured data only. No organisation identity is described here
 * because the legal name, registration and address are unconfirmed; a
 * `WebSite` node with a name, URL and languages is true regardless.
 *
 * Emitted only when an origin is configured: JSON-LD requires absolute URLs.
 */
export function WebsiteJsonLd() {
  if (!siteOrigin()) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AKOK GROUP",
    url: localizedPublicUrl("en", routes.home),
    inLanguage: ["en", "fr"],
  };

  return (
    <script
      type="application/ld+json"
      // Static, developer-authored JSON: no user input reaches this string.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
