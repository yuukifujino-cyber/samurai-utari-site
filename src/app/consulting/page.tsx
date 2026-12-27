import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { AxLp } from "@/components/ax-lp";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "AX支援 | 株式会社サムライウタリ",
  description:
    "AXの推進室を、社外に持ちませんか。業務の流れ、人の役割、評価、経営の計画までを組み直すAX（AIによる組織変革）を、北海道の中堅企業の現場に入って支援します。",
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
