import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 検索エンジンに知らせるページの一覧。転送だけのページ（/ai-training、/claudecode）は載せない。
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/consulting`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/koukoku`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
