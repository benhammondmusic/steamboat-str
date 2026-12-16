import type { MetadataRoute } from "next";
import { property } from "@/data/property";

/** Required for metadata routes under `output: "export"`. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: property.siteUrl, changeFrequency: "monthly", priority: 1 }];
}
