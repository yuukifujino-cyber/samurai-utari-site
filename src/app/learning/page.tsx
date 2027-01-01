import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Nav } from "@/components/nav";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { LearningJoin } from "@/components/learning-join";
import { LearningPlayer } from "@/components/learning-player";
import { allLessonsReady, comingChapters, freeChapter, freeLessons, phrases } from "@/data/learning";
import { MEMBER_COOKIE, isValidMemberCookie, memberTrialMode } from "@/lib/members";
import { logoutMember } from "./actions";
import "@/components/learning.css";

const title = "AX動画講座｜AI推進の担当者が最初に見る動画｜株式会社サムライウタリ";
const description =
  "社内でAIを進める役を任された方のための、AX（AIトランスフォーメーション）の動画講座です。無料の会員登録で、第1章の4本をご覧いただけます。札幌の株式会社サムライウタリが制作しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/learning" },
  // 4本の動画がそろうまでは、検索エンジンに載せない。
  ...(allLessonsReady ? {} : { robots: { index: false, follow: false } }),
  // 画像はサイト共通のものを明示する（ページ側で openGraph を書くと、親の画像が引き継がれないため）。
  openGraph: { title, description, type: "website", url: "/learning", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default async function LearningPage() {
  const isMember = isValidMemberCookie((await cookies()).get(MEMBER_COOKIE)?.value);
  // 会員でない方には、動画ファイルの場所を渡さない。
  const lessons = isMember ? freeLessons : freeLessons.map((l) => ({ no: l.no, title: l.title, goal: l.goal }));

  return (
    <main>
      <Nav />
      <div className="learn">
        <header className="head">
          <div className="wrap">
            <p className="eyebrow">AX Learning</p>
            <h1>
              <span className="ph">AI推進の担当者が、</span>
              <span className="ph">最初に見る動画講座。</span>
            </h1>
            <span className="stroke" aria-hidden="true" />
            <p className="sub">
              <span className="ph">無料の会員登録で、</span>
              <span className="ph">第1章の4本を</span>
              <span className="ph">ご覧いただけます。</span>
            </p>
            <p className="lead">
              AX（AIトランスフォーメーション）は、AIを使うことではなく、AIを前提に業務を作り直すことです。社内でAIを進める役を任された方が、何から始めるかを1本ずつ学べます。
            </p>
          </div>
        </header>

        <section className="watch" id="watch">
          <div className="wrap">
            <div className="chapter">
              <p className="chapter-no">第{freeChapter.no}章</p>
              <h2 className="chapter-title">
                {phrases(freeChapter.title).map((part, i) => (
                  <span key={i} className="ph">
                    {part}
                  </span>
                ))}
              </h2>
              <p className="chapter-goal">見終わると：{freeChapter.goal}</p>
            </div>
            <LearningPlayer lessons={lessons} locked={!isMember} />
            {isMember && (
              <form action={logoutMember} className="member-line">
                <span>会員登録ずみです。</span>
                <button type="submit">ログアウト</button>
              </form>
            )}
          </div>
        </section>

        {!isMember && (
          <section className="join" id="join">
            <div className="wrap">
              <div className="join-text">
                <h2>
                  <span className="ph">会員登録</span>
                  <span className="ph">（無料）</span>
                </h2>
                <p>
                  会社名、お名前、メールアドレスの3つだけで、すぐにご覧いただけます。続きの章を公開した時は、メールでお知らせします。
                </p>
              </div>
              <LearningJoin trial={memberTrialMode} />
            </div>
          </section>
        )}

        <section className="next">
          <div className="wrap">
            <h2>
              <span className="ph">第2章からは、</span>
              <span className="ph">順に公開します。</span>
            </h2>
            <p className="note">
              公開した時は、会員の方にメールでお知らせします。
            </p>
            <ol className="chapters">
              {comingChapters.map((c) => (
                <li key={c.no}>
                  <span className="c-no">第{c.no}章</span>
                  <span className="c-title">
                    {phrases(c.title).map((part, i) => (
                      <span key={i} className="ph">
                        {part}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ask">
          <div className="wrap">
            <h2>
              <span className="ph">動画を見て、</span>
              <span className="ph">自社での進め方を</span>
              <span className="ph">相談したくなったら。</span>
            </h2>
            <p>
              社内の育成に伴走してほしい、組織への広げ方に悩んでいる。そんな時は、お声がけください。弊社は札幌から、北海道の会社のAI推進室づくりをご一緒しています。最初のご相談は1時間、無料です。
            </p>
            <a href="#contact" className="btn">
              1時間のご相談はこちら
            </a>
          </div>
        </section>
      </div>
      <Contact lead="育成の伴走、組織への広げ方のご相談は、こちらからどうぞ。最初のご相談は1時間、無料です。" />
      <Footer />
    </main>
  );
}
