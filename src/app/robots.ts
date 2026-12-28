import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 全ページの巡回を許可し、sitemap の場所を知らせる。
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
