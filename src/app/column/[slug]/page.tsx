import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { columnBodies } from "@/content/column";
import { formatColumnDate, visibleColumnArticles } from "@/data/column";
import { SITE_URL } from "@/lib/site";
import "@/components/column.css";

// 一覧にある記事だけをビルド時につくる。それ以外のアドレスは「見つかりません」になる。
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleColumnArticles().map((a) => ({ slug: a.slug }));
}

function findArticle(slug: string) {
  return visibleColumnArticles().find((a) => a.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/column/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return {};
  const url = `/column/${article.slug}`;
  return {
    title: article.metaTitle,
    description: article.description,
    alternates: { canonical: url },
    // 下書きは、検索エンジンに載せない。
    ...(article.published ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      title: article.metaTitle,
      description: article.description,
      type: "article",
      url,
      publishedTime: article.date,
      ...(article.updated ? { modifiedTime: article.updated } : {}),
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ColumnArticlePage({ params }: PageProps<"/column/[slug]">) {
  const { slug } = await params;
  const article = findArticle(slug);
  const Body = columnBodies[slug];
  if (!article || !Body) notFound();

  const url = `${SITE_URL}/column/${article.slug}`;
  // 検索エンジン向けの記事の情報。著者と発行元は会社。
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    inLanguage: "ja",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: "株式会社サムライウタリ", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "株式会社サムライウタリ",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo/primary/logo-primary-jp.png` },
    },
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <div className="column">
        <article className="inner">
          {!article.published && (
            <p className="draft">
              下書きです。本番のサイトには出ていません。赤い【 】の所は、これから書く所です。
            </p>
          )}
          <p className="eyebrow">
            <Link href="/column">Column</Link>
          </p>
          <h1>
            {/* 題は「：」と「、」の後ろでだけ折り返す（単語の途中で切れないように）。 */}
            {article.title.split(/(?<=[：、])/).map((part) => (
              <span key={part} className="ph">
                {part}
              </span>
            ))}
          </h1>
          <span className="stroke" aria-hidden="true" />
          <p className="meta">
            <time dateTime={article.date}>{formatColumnDate(article.date)}</time>
            {article.updated && (
              <>
                {"　"}更新 <time dateTime={article.updated}>{formatColumnDate(article.updated)}</time>
              </>
            )}
            {"　"}株式会社サムライウタリ
          </p>
          <div className="body">
            <Body />
          </div>
          <div className="cta">
            <p>
              <span className="ph">「うちの場合はどこから始めるか」を、</span>
              <span className="ph">1時間で整理します。無料です。</span>
            </p>
            <Link href="/consulting#contact" className="btn">
              1時間のご相談はこちら
            </Link>
          </div>
          <p className="back">
            <Link href="/column">コラムの一覧へ</Link>
          </p>
        </article>
      </div>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
