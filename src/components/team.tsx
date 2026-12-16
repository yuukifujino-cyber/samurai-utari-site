"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollFadeIn } from "./scroll-fade-in";

type Member = {
  name: string;
  nameEn: string;
  role: string;
  motto: string;
  bio: string[];
  photo: string;
  initial: string;
};

const members: Member[] = [
  {
    name: "藤野 悠生",
    nameEn: "Yuki Fujino",
    role: "CEO",
    motto: "「現代の松下村塾をつくる」",
    bio: [
      "兵庫県神戸市出身。広島大学在学中、キャリア支援NPOの地方支部立ち上げを主導し、3名の組織を15名規模に拡大、年間300名の地方大学生にキャリアの入口を届ける。",
      "2021年、新卒入社した東証一部上場企業を1ヶ月で退職し独立、同年に広島で若者起業家シェアハウスを創業し、累計200名超の大学生が全国から集う拠点を築く。2022年よりゲーミフィケーション型の地方起業スクールにて北海道拠点立ち上げを担う。",
      "2023年より事業開発コンサルタントとして、外資系製薬会社のヘルスケアサービス立ち上げ、大手自動車メーカーの地域共創型サービス立ち上げなど、調査・設計・実行を一気通貫で担う。",
      "2024年に株式会社サムライウタリを設立。「育てる・つなぐ・変える」の3軸で、地方と都市の格差を埋める事業を推進している。",
    ],
    photo: "/photos/fujino.webp",
    initial: "YF",
  },
  {
    name: "アントニアンズ 大我",
    nameEn: "Taiga Antonians",
    role: "COO",
    motto: "「ポテンシャルを解放する」",
    bio: [
      "兵庫県神戸市出身。大学在学中、学生向けのキャリア開発コミュニティを創業し、累計112名の会員を輩出。楽天・リクルート・デロイト・P&Gなど大手企業へ進む人材を多数送り出す。",
      "2018年、高校生キャリア雑誌を創業し、クラウドファンディングとオンラインサロンで資金を集め、5,000名の高校生に届ける。翌2019年には起業家シェアハウスを創業、累計20名超の若者が入居する若手起業家の交差点を築く。",
      "自身の強みを活かせる領域を見つけることが幸せに生きる鍵である──その確信から、2021年にコーチング事業を開始。学生・社会人・経営者など多様な領域の人材のポテンシャル解放に一貫して取り組む。",
      "2022年より地方創生文脈での土着企業コンサルティングを開始、2023年にはアントレプレナーシッププログラムの提供も始動。現在は株式会社Armory・株式会社PLOWNOWの役員も兼務し、複数の事業に経営者として関わる。",
    ],
    photo: "/photos/antonians.webp",
    initial: "TA",
  },
  {
    name: "宮代 健太",
    nameEn: "Kenta Miyashiro",
    role: "CSO",
    motto: "「人生を無限で表現する」",
    bio: [
      "神奈川県茅ヶ崎市出身。日本大学在学中、アジア最大級の留学エージェンシーや社会課題解決を目的としたNPO法人と提携し、国際協力団体リーダー層への指導・組織構築プログラムを自ら開発し、法人含め約30団体を輩出。",
      "その後、数百名単位の会員制ビジネスモデルのマーケティングを専門領域とし、地方の起業スクールにてサービス・カリキュラム改善に従事。",
      "2018年よりエンタメ領域での商品開発・プラットフォーム構築に取り組み、北海道栗山町、千葉県勝浦市、兵庫県丹波市、奈良県下市町、福岡県糸島市、熊本県芦北町などで若手人材が集う地方拠点の継続運営に現在取り組んでいる。",
    ],
    photo: "/photos/miyashiro.png",
    initial: "KM",
  },
];

function PhotoOrInitial({
  photo,
  initial,
  name,
}: {
  photo: string;
  initial: string;
  name: string;
}) {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="relative w-[200px] h-[200px] mx-auto mb-8">
      {/* 外円（装飾・ロゴ調の二重円） */}
      <div className="absolute -inset-2 rounded-full border border-[#1f4a86]/25" />
      <div className="absolute -inset-[3px] rounded-full border border-[#123563]/40" />
      {/* 写真本体 */}
      <div className="relative w-full h-full rounded-full border border-[#123563]/60 overflow-hidden bg-[#f5efe0] flex items-center justify-center">
        {imgError ? (
          <span className="text-2xl font-light text-[#0a2044]/30 tracking-[0.1em]">
            {initial}
          </span>
        ) : (
          <Image
            src={photo}
            alt={name}
            width={200}
            height={200}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        )}
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section id="team" className="py-[160px] md:py-[220px] px-6 md:px-[60px] bg-[#faf8f3]">
      <ScrollFadeIn>
        <p className="text-[13px] tracking-[0.4em] text-[#0a2044]/45 mb-12 md:mb-16 max-w-[980px] mx-auto">
          <span
            className="text-[#123563] font-medium"
            style={{ fontFamily: 'var(--font-noto-serif), "Noto Serif JP", serif' }}
          >
            UTARI
          </span>
          <span className="text-[10px] ml-3 uppercase text-[#0a2044]/30">/ Team</span>
        </p>
      </ScrollFadeIn>
      <div className="grid md:grid-cols-3 gap-14 md:gap-10 max-w-[980px] mx-auto">
        {members.map((m, i) => (
          <ScrollFadeIn key={i}>
            <div className="text-center">
              <PhotoOrInitial photo={m.photo} initial={m.initial} name={m.name} />
              <h3
                className="text-xl font-medium mb-1 text-[#123563]"
                style={{ fontFamily: 'var(--font-noto-serif), "Noto Serif JP", serif' }}
              >
                {m.name}
              </h3>
              <p className="text-[11px] text-[#0a2044]/45 tracking-[0.2em] uppercase mb-5">
                {m.role}
              </p>
              <p
                className="text-[13px] text-[#1f4a86] mb-6"
                style={{ fontFamily: 'var(--font-noto-serif), "Noto Serif JP", serif' }}
              >
                {m.motto}
              </p>
              <div
                className="text-[13px] text-[#0a2044]/75 leading-[2] max-w-[320px] mx-auto space-y-4 text-left"
                style={{ fontFamily: 'var(--font-noto-serif), "Noto Serif JP", serif' }}
              >
                {m.bio.map((paragraph, j) => (
                  <p key={j}>{paragraph}</p>
                ))}
              </div>
            </div>
          </ScrollFadeIn>
        ))}
      </div>
    </section>
  );
}
