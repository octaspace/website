import type { MetadataRoute } from "next";

// Built once into out/robots.txt (static export).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://octa.space/sitemap.xml",
  };
}
