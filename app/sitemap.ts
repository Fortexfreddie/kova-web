import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

export const dynamic = "force-static";

// Google only relies on `lastmod` when it reflects a genuine content change, so
// these are the dates the visible copy last changed, not the build date. Bump
// the matching date whenever that page's content is edited.
const homeUpdated = new Date("2026-10-29");
const legalUpdated = new Date("2026-10-29");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: homeUpdated,
    },
    {
      url: `${site.url}/privacy/`,
      lastModified: legalUpdated,
    },
    {
      url: `${site.url}/terms/`,
      lastModified: legalUpdated,
    },
  ];
}
