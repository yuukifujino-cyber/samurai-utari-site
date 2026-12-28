import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { formatColumnDate, visibleColumnArticles } from "@/data/column";
import "@/components/column.css";

const title = "コラム｜AI推進室のつくり方と進め方｜株式会社サムライウタリ";
const description =
  "札幌の株式会社サムライウタリのコラムです。北海道の会社がAI推進室を社内につくる時の進め方や、生成AIを現場に根づかせる時の考え方をお伝えします。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/column" },
  // 画像はサイト共通のものを明示する（ページ側で openGraph を書くと、親の画像が引き継がれないため）。
  openGraph: { title, description, type: "website", url: "/column", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function ColumnIndexPage() {
  const articles = visibleColumnArticles();
  // 出せる記事が1本もない間は、このページ自体を出さない。
  if (articles.length === 0) notFound();

  return (
    <main className="min-h-screen flex flex-col">
      <Nav />
      <div className="column">
        <div className="inner">
          <p className="eyebrow">Column</p>
          <h1>コラム</h1>
          <span className="stroke" aria-hidden="true" />
          <p className="list-lead">
            <span className="ph">AI推進室のつくり方と、</span>
            <span className="ph">現場への根づかせ方をお伝えします。</span>
          </p>
          <ul className="list">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/column/${a.slug}`}>
                  <span className="date">
                    <time dateTime={a.date}>{formatColumnDate(a.date)}</time>
                    {!a.published && <span className="tag">下書き</span>}
                  </span>
                  <span className="title">{a.title}</span>
                  <span className="desc">{a.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Footer />
    </main>
  );
}
