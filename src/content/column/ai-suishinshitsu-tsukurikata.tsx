// 記事「AI推進室の作り方」の本文。
// 【 】の2か所（class="todo"）は藤野さんが書く所。埋まるまで公開しない（src/data/column.ts の published）。
// 数字（27.8%、467社、89.2%、48.4%）は帝国データバンク札幌支店のページで 2026-12-28 に確認。
// 役割の時間、30日の測り方、半年の流れは提案資料と同じ内容。資料が変わったらここも直す。

export function AiSuishinshitsuTsukurikata() {
  return (
    <>
      <p>
        「AIを進める担当を置きたい。でも、専任で出せる人がいない。」北海道の会社の方から、いちばんよく聞くお話です。
        <span className="todo">
          【ここは藤野さんが実際に聞いた言葉に差し替える。まだ聞いていなければ、この1文は外す】
        </span>
      </p>
      <p>
        帝国データバンク札幌支店の調査（2026年3月、道内467社が回答）では、生成AIを業務で使っている会社は27.8%でした。使っている会社の89.2%は「効果が出ている」と答えています。一方で、課題には「情報の正確性」（48.4%）のほか、専門の人材とノウハウの不足、どの業務に使うかが挙がっています（
        <a href="https://www.tdb.co.jp/report/economic/20260610-genai-hokkaido/" target="_blank" rel="noopener noreferrer">
          調査の詳細
        </a>
        ）。
      </p>
      <p>
        使えば効果は出る。止まるのは、進める人と決め方がないから。この記事では、専任がいない会社がAI推進室をつくる時の進め方を、半年の流れでお伝えします。
      </p>

      <h2>
        <span className="ph">1. AI推進室は「部署」ではなく</span>
        <span className="ph">「3つの役割」です</span>
      </h2>
      <p>
        新しい部署も、専任の採用も、最初は要りません。要るのは、次の3つの役割を、いまいる方が兼務で持つことです。
      </p>
      <ul className="roles" aria-label="3つの役割と、時間の目安">
        <li>
          <span className="role-name">経営者</span>
          <span className="role-do"><span className="ph">目標の数字を決め、</span><span className="ph">続けるかを決める</span></span>
          <span className="role-time">月2時間</span>
        </li>
        <li>
          <span className="role-name">管理職</span>
          <span className="role-do"><span className="ph">出来の確かめ方と、</span><span className="ph">使ってよい範囲を</span><span className="ph">決める</span></span>
          <span className="role-time">週1時間</span>
        </li>
        <li>
          <span className="role-name">推進メンバー</span>
          <span className="role-do"><span className="ph">自分の業務で</span><span className="ph">AIを試し、</span><span className="ph">自分で作る</span></span>
          <span className="role-time">週3〜5時間</span>
        </li>
      </ul>
      <p>
        推進メンバーは、ITに詳しい方より、その業務を一番よく分かっている方が向いています。AIの出来が良いか悪いかを判定できるのは、その業務を知っている方だけだからです。
      </p>

      <h2>
        <span className="ph">2. 最初の30日：</span>
        <span className="ph">業務を1つだけ選び、</span>
        <span className="ph">数字を1つ出す</span>
      </h2>
      <p>
        全社に広げる前に、1人が1つの業務で試します。選ぶのは、回数が多く、人によってやり方が変わらない業務です。
      </p>
      <p>
        始める前に、いまの所要時間、件数、手戻りを測っておきます。30日後に同じ測り方で比べると、社内に説明できる数字が1つ手に入ります。売上は外の要因が混ざるので、最初は時間で比べられる業務がおすすめです。
      </p>
      <p>
        数字が出なかった時も、失敗ではありません。時間が取れなかったのか、業務の選び方が合わなかったのかを言葉にして、対象を替えてもう30日試します。
      </p>

      <h2>
        <span className="ph">3. 3か月目から：</span>
        <span className="ph">1人の成果を、</span>
        <span className="ph">部門のやり方にする</span>
      </h2>
      <p>
        1人がうまくいっても、放っておくと「あの人だけが使っている」で終わります。ここで管理職の方の出番です。
      </p>
      <ul>
        <li>最初の数字を、部門の全員に見せる</li>
        <li>勉強会で画面を見せ合い、業務を2〜3つに広げる</li>
        <li>使ってよい範囲と、出来の確かめ方をAIポリシー（利用のルール）にする</li>
        <li>AIを進めた仕事を、評価にどう入れるかを決める</li>
      </ul>
      <p>
        熱意には頼りません。忙しい方ほど使わなくなるので、触る時間を業務として空けることが、いちばん効きます。
      </p>
      <ol className="steps" aria-label="半年の流れ">
        <li>
          <span className="step-when">1か月目</span>
          <span className="step-what">現在地を確かめる</span>
        </li>
        <li>
          <span className="step-when">2か月目</span>
          <span className="step-what">1人で試す</span>
        </li>
        <li>
          <span className="step-when">3〜4か月目</span>
          <span className="step-what">広げる</span>
        </li>
        <li>
          <span className="step-when">5〜6か月目</span>
          <span className="step-what">根づかせる</span>
        </li>
      </ol>

      <h2>4. つまずきやすい3つの所</h2>
      <ol>
        <li>AIツールを全員に配って終わる。使うかどうかが人しだいになります。</li>
        <li>目標の数字を決めずに始める。効果が出ているのか、誰にも分からなくなります。</li>
        <li>推進メンバーの時間を空けない。通常の業務に押されて、1か月で止まります。</li>
      </ol>
      <p className="todo">
        【ここに藤野さんの見立てを2〜3文。たとえば、道内の会社を見ていて感じる「止まる理由」や、若い方に任せる時のコツなど。藤野さんにしか書けない所なので、空けてあります】
      </p>

      <h2>まとめ</h2>
      <p>
        AI推進室は、大きな組織でなくても始められます。3つの役割を決め、業務を1つ選び、30日で数字を1つ出す。そこから部門のやり方にしていく。半年たつと、AIを進める人とルールが、会社の中に残ります。
      </p>
      <p>
        弊社は札幌から、北海道の会社のAI推進室づくりをご一緒しています。「うちの場合はどこから始めるか」を1時間で整理するご相談を、無料でお受けしています。
      </p>
    </>
  );
}
