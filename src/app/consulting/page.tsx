import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { AxLp } from "@/components/ax-lp";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

// ★ 題、説明、見出しの下の1文は、席の言い方を藤野さんに確認中。返事で差し替えることがある。
const title = "AI推進室の立ち上げ支援｜北海道・札幌｜株式会社サムライウタリ";
const description =
  "AI推進室を、社内に一緒につくりませんか。札幌のサムライウタリが北海道の会社に伺い、半年で、AIを進める人とAIポリシー、評価の案を御社の中に残します。生成AIの導入から定着まで。最初のご相談は1時間、無料です。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/consulting" },
  // 画像はサイト共通のものを明示する（ページ側で openGraph を書くと、親の画像が引き継がれないため）。
  openGraph: { title, description, type: "website", url: "/consulting", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function ConsultingPage() {
  return (
    <main>
      <Nav />
      <AxLp />
      <Contact lead="AIをまだ入れていない段階でも、入れたまま止まっている段階でも、お話をうかがいます。最初のご相談は1時間、無料です。" />
      <Footer />
    </main>
  );
}
