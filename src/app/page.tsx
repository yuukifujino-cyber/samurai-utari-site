import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Opening } from "@/components/opening";
import { Philosophy } from "@/components/philosophy";
import { Mission } from "@/components/mission";
import { Why } from "@/components/why";
import { How } from "@/components/how";
import { Service } from "@/components/service";
import { Gallery } from "@/components/gallery";
import { Team } from "@/components/team";
import { Contact } from "@/components/contact";
import { CompanyInfo } from "@/components/company-info";
import { Footer } from "@/components/footer";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: "website",
    url: "/",
    images: ["/opengraph-image"],
  },
};

// 検索エンジンに会社の基本情報を伝える構造化データ。表記は会社概要のまま。実績の数や評価は入れない。
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "株式会社サムライウタリ",
  alternateName: "SAMURAI UTARI Inc.",
  url: SITE_URL,
  logo: `${SITE_URL}/logo/primary/logo-primary-jp.png`,
  description: HOME_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressCountry: "JP",
    addressRegion: "北海道",
    addressLocality: "札幌市白石区",
    streetAddress: "栄通6丁目8-17",
  },
  areaServed: { "@type": "AdministrativeArea", name: "北海道" },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <Hero />
      <Opening />
      <Philosophy />
      <Mission />
      <Why />
      <How />
      <Service />
      <Gallery />
      <Team />
      <Contact />
      <CompanyInfo />
      <Footer />
    </main>
  );
}
