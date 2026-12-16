import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { ConsultingLp } from "@/components/consulting-lp";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "経営企画支援 | 株式会社サムライウタリ",
  description:
    "絵に描いた餅で終わらせず、戦略から実行まで一気通貫で支援します。通常業務ではない新しい試みのプロジェクトを、事業と組織の両面から引き受けます。",
};

export default function ConsultingPage() {
  return (
    <main>
      <Nav />
      <ConsultingLp />
      <Contact />
      <Footer />
    </main>
  );
}
