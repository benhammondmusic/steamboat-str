import type { MetadataRoute } from "next";
import { property } from "@/data/property";

/** Required for metadata routes under `output: "export"`. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${property.siteUrl}/sitemap.xml`,
  };
}
