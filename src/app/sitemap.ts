import type { MetadataRoute } from "next";
import { visibleColumnArticles } from "@/data/column";
import { SITE_URL } from "@/lib/site";

// 検索エンジンに知らせるページの一覧。転送だけのページ（/ai-training、/claudecode）は載せない。
export default function sitemap(): MetadataRoute.Sitemap {
  // コラムは、公開ずみの記事だけを載せる（下書きは載せない）。
  const articles = visibleColumnArticles().filter((a) => a.published);
  const column: MetadataRoute.Sitemap =
    articles.length === 0
      ? []
      : [
          { url: `${SITE_URL}/column`, changeFrequency: "monthly", priority: 0.6 },
          ...articles.map((a) => ({
            url: `${SITE_URL}/column/${a.slug}`,
            lastModified: a.updated ?? a.date,
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
        ];
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/consulting`, changeFrequency: "monthly", priority: 0.9 },
    ...column,
    { url: `${SITE_URL}/koukoku`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
