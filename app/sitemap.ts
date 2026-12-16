import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/changelog", "/install", "/privacy", "/terms"].map((page) => ({ url: SITE_URL + page }));
}
