import type { Metadata } from "next";
// 書体はサイトの中に持つ（ビルド時に外部から取得しない）。
// 使う太さだけを読み込み、文字の範囲ごとに分割されたファイルを必要な分だけ配信する。
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/noto-sans-jp/wght.css";
import "@fontsource/noto-serif-jp/400.css";
import "@fontsource/noto-serif-jp/500.css";
import "@fontsource/noto-serif-jp/600.css";
import "./globals.css";
import { GOOGLE_SITE_VERIFICATION, HOME_DESCRIPTION, HOME_TITLE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  // 相対パスで書いた canonical、og:url、共有用の画像を、正式なアドレスで出すための土台。
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  // canonical と og:url はページごとに書く（ここに書くと、ほかのページにも同じ値が引き継がれるため）。
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: "website",
  },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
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
