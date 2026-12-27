import type { Metadata } from "next";
// 書体はサイトの中に持つ（ビルド時に外部から取得しない）。
// 使う太さだけを読み込み、文字の範囲ごとに分割されたファイルを必要な分だけ配信する。
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/noto-sans-jp/wght.css";
import "@fontsource/noto-serif-jp/400.css";
import "@fontsource/noto-serif-jp/500.css";
import "@fontsource/noto-serif-jp/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "株式会社サムライウタリ | SAMURAI UTARI Inc.",
  description:
    "夢なき者に理想を。地方に、革命を。AX支援・人材教育事業を展開する株式会社サムライウタリのコーポレートサイト。",
  openGraph: {
    title: "株式会社サムライウタリ | SAMURAI UTARI Inc.",
    description: "夢なき者に、理想を。地方に、革命を。",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-32.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-48.png", sizes: "48x48", type: "image/png" },
    ],
  },
  themeColor: "#123563",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
