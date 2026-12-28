// コラム（記事）の一覧。記事を足す時は、ここに1件足し、本文を src/content/column/ に置く。

export type ColumnArticle = {
  /** アドレスの最後の部分（/column/〇〇）。 */
  slug: string;
  /** 記事の題（ページの一番上の見出し）。 */
  title: string;
  /** タブの題。 */
  metaTitle: string;
  /** 検索結果と一覧に出す説明文。 */
  description: string;
  /** 公開日（YYYY-MM-DD）。公開する日に合わせて直す。 */
  date: string;
  /** 直した日（YYYY-MM-DD）。直した時だけ書く。 */
  updated?: string;
  /**
   * 公開してよいか。false のあいだは、本番では出さない（一覧、サイトマップ、メニューにも出ない）。
   * プレビューと手元では、見た目を確かめられるように「下書き」の帯つきで出す。
   */
  published: boolean;
};

export const columnArticles: ColumnArticle[] = [
  {
    slug: "ai-suishinshitsu-tsukurikata",
    title: "AI推進室の作り方：専任の担当者がいない会社が、最初の半年でやること",
    metaTitle: "AI推進室の作り方｜専任がいない会社が半年でやること｜サムライウタリ",
    description:
      "専任の担当者がいない会社が、AI推進室をつくる時の進め方をまとめました。3つの役割を兼務で決め、業務を1つ選び、30日で数字を1つ出す。北海道の会社に向けた、最初の半年の流れです。",
    date: "2026-12-28",
    // 【 】の2か所を藤野さんが埋めてOKするまで false のままにする。
    published: false,
  },
];

/** 公開ずみの記事が1本でもあるか。メニューとフッターにコラムを出すかの判断に使う。 */
export const hasPublishedColumn = columnArticles.some((a) => a.published);

/** 本番かどうか（Vercel の本番ビルドだけ true）。サーバー側だけで使う。 */
const isProduction = process.env.VERCEL_ENV === "production";

/** いま出してよい記事。本番は公開ずみだけ、プレビューと手元は下書きも含む。サーバー側だけで使う。 */
export function visibleColumnArticles(): ColumnArticle[] {
  return columnArticles
    .filter((a) => a.published || !isProduction)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function formatColumnDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}
