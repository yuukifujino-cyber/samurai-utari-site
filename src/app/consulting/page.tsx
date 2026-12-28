import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { AxLp } from "@/components/ax-lp";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

const title = "AX支援 | 株式会社サムライウタリ";
const description =
  "AI推進室を、社内に一緒につくりませんか。業務の流れ、人の役割、評価、経営の計画までを組み直すAX（AIによる組織変革）を、地方の会社の現場に入って、御社と一緒にやりきります。";

export const metadata: Metadata = {
  title,
  description,
  // 共有された時の見出しと説明も、このページの内容にする（サイト共通の文に戻らないように）。
  // 画像はサイト共通のものを明示する（ページ側で openGraph を書くと、親の画像が引き継がれないため）。
  openGraph: { title, description, type: "website", images: ["/opengraph-image"] },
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
