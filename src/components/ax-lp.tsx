"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { MotionConfig, animate, motion, useInView } from "framer-motion";
import { ScrollFadeIn } from "./scroll-fade-in";
import "./ax-lp.css";

type Who = "human" | "ai" | "check";

// 例として見せる業務の流れ。after は、組み直したあとに誰が担うか。
const flowSteps: { title: string; after: Who; note?: string }[] = [
  { title: "お客様から依頼を受ける", after: "human" },
  { title: "過去の似た案件を探す", after: "ai" },
  { title: "見積もりの下書きをつくる", after: "ai" },
  { title: "金額と条件を確かめる", after: "check", note: "お金が動く工程は、人が確認" },
  { title: "お客様に送る", after: "check", note: "社外に出る工程は、人が確認" },
];

const whoLabel: Record<Who, string> = { human: "人", ai: "AI", check: "人が確認" };

function FlowDemo() {
  const [after, setAfter] = useState(false);

  // 読み込みのあと、一度だけ「AXのあと」へ切り替えて見せる。動きを減らす設定の人には、すぐ切り替える
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setAfter(true), reduce ? 0 : 1400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`flow${after ? " after" : ""}`} aria-label="例：見積もり業務での、人とAIの配置">
      <div className="flow-head">
        <span className="cap">例：見積もり業務の流れ</span>
        <div className="seg" role="group" aria-label="表示の切り替え">
          <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>
            いま
          </button>
          <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>
            AXのあと
          </button>
        </div>
      </div>
      <ol className="steps">
        {flowSteps.map((step, i) => (
          <li key={step.title} data-after={step.after}>
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <span className="t">
              {step.title}
              {step.note && <small>{step.note}</small>}
            </span>
            <span className="who">{after ? whoLabel[step.after] : "人"}</span>
          </li>
        ))}
      </ol>
      <p className="flow-foot">
        AXは、AIを足すことではありません。業務を工程に分け、AIに任せる工程と、人が決める工程を引き直すことです。
      </p>
    </div>
  );
}

// 「私たちの実践」で見せる、自社の仕事の流れ（代表の毎日の仕事）
const caseSteps: { verb: string; ai?: string; human: string; out: string }[] = [
  { verb: "話す", ai: "話した言葉を、その場で文字にする", human: "考えたことや気づきを、声で残す", out: "音声の記録" },
  { verb: "残す", ai: "毎朝、記録を自動でデータレイクに取り込み、判断や気づきを1件1行に整える", human: "読み返して、ちがうところを直す", out: "ある1日で、47件の記録" },
  { verb: "決める", ai: "目標につながるタスクの案を出す", human: "中身と期限に納得したものだけを、一覧に入れる", out: "目標につながるタスクの一覧" },
  { verb: "動く", ai: "平日の朝に今日やる3つを知らせ、止まっている仕事がないかを毎朝見回る", human: "今日の3つに集中する", out: "今日やる3つ" },
];

// 画面に入ったら、少し遅れて下から現れる（階段などを順に見せる用）
function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

// 画面に入ったら、0から数字を数え上げる。動きを減らす設定の人には、最初から数字を出す
function CountUp({ value, digits = 1 }: { value: number; digits?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        node.textContent = v.toFixed(digits);
      },
    });
    return () => controls.stop();
  }, [inView, value, digits]);

  return <span ref={ref}>{value.toFixed(digits)}</span>;
}

// 3つの輪。画面に入ったら、線を一本ずつ引いて見せる
const ringCircles = [
  { cls: "ring r1", cx: 240, cy: 165 },
  { cls: "ring r2", cx: 163, cy: 300 },
  { cls: "ring r3", cx: 317, cy: 300 },
];

function Rings() {
  return (
    <svg viewBox="0 0 480 470" role="img" aria-label="組織を変える、生成AIを使いこなす、業務を組み直す。3つの輪が重なる中心が、AIで動く組織">
      {ringCircles.map((c, i) => (
        <motion.circle
          key={c.cls}
          className={c.cls}
          cx={c.cx}
          cy={c.cy}
          r="128"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: i * 0.35 }}
        />
      ))}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, delay: 1.3 }}
      >
        <text x="240" y="92" textAnchor="middle" fontSize="18">組織を変える</text>
        <text className="en" x="240" y="114" textAnchor="middle" fontSize="9.5">ORGANIZATION</text>
        <text x="112" y="350" textAnchor="middle" fontSize="18">生成AIを</text>
        <text x="112" y="376" textAnchor="middle" fontSize="18">使いこなす</text>
        <text x="368" y="350" textAnchor="middle" fontSize="18">業務を</text>
        <text x="368" y="376" textAnchor="middle" fontSize="18">組み直す</text>
        <circle cx="240" cy="262" r="3.5" fill="#e8dfc9" />
        <text x="240" y="244" textAnchor="middle" fontSize="15" fontWeight="500">AIで動く組織</text>
      </motion.g>
    </svg>
  );
}

// A・B・Cの小さな図。線だけで描き、生成り色で要点を示す
function FigOrg() {
  return (
    <svg viewBox="0 0 280 120" role="img" aria-label="経営と現場のあいだに推進役を置く図">
      <path className="ln" d="M140 24 V52 M60 52 H220 M60 52 V66 M140 52 V62 M220 52 V66 M140 78 V96 M100 96 H180 M100 96 V102 M180 96 V102" />
      <circle className="nd" cx="140" cy="18" r="6" />
      <circle className="nd" cx="60" cy="72" r="6" />
      <circle className="nd" cx="220" cy="72" r="6" />
      <circle className="key" cx="140" cy="70" r="8" />
      <circle className="nd" cx="100" cy="108" r="5" />
      <circle className="nd" cx="180" cy="108" r="5" />
      <text x="154" y="22">経営</text>
      <text className="k" x="156" y="74">推進役</text>
      <text x="22" y="96">管理職</text>
      <text x="234" y="96">管理職</text>
    </svg>
  );
}

function FigAi() {
  return (
    <svg viewBox="0 0 280 120" role="img" aria-label="仕事の説明書を読ませ、AIに任せ、合格の線で確かめる図">
      <rect className="bx" x="4" y="44" width="76" height="42" />
      <rect className="bx" x="102" y="44" width="76" height="42" />
      <rect className="bx key-line" x="200" y="44" width="76" height="42" />
      <path className="ln" d="M80 65 H98 M178 65 H196" />
      <path className="ar" d="M94 61 L99 65 L94 69 M192 61 L197 65 L192 69" />
      <text x="42" y="69" textAnchor="middle">説明書</text>
      <text x="140" y="69" textAnchor="middle">AI</text>
      <text className="k" x="238" y="69" textAnchor="middle">合格の線</text>
      <text className="s" x="42" y="32" textAnchor="middle">読ませる</text>
      <text className="s" x="140" y="32" textAnchor="middle">任せる</text>
      <text className="s" x="238" y="32" textAnchor="middle">確かめる</text>
      <path className="ln dash" d="M238 86 V104 H42 V86" />
      <text className="s" x="140" y="116" textAnchor="middle">足りなければ、説明書を直す</text>
    </svg>
  );
}

function FigWork() {
  const xs = [58, 98, 138, 178, 218, 258];
  return (
    <svg viewBox="0 0 280 120" role="img" aria-label="いまはすべて人が行う6つの工程を、なくす工程、AIに任せる工程、人が決める工程に引き直す図">
      <text className="s" x="4" y="34">いま</text>
      <text className="s" x="4" y="90">あと</text>
      <path className="ln" d="M58 30 H258 M58 86 H258" />
      {xs.map((x) => (
        <circle key={`a${x}`} className="nd" cx={x} cy="30" r="7" />
      ))}
      <circle className="nd" cx="58" cy="86" r="7" />
      <circle className="nd dash" cx="98" cy="86" r="7" />
      <path className="ln" d="M94 82 L102 90 M102 82 L94 90" />
      <circle className="ai" cx="138" cy="86" r="7" />
      <circle className="ai" cx="178" cy="86" r="7" />
      <circle className="key" cx="218" cy="86" r="7" />
      <circle className="nd" cx="258" cy="86" r="7" />
      <text className="s" x="98" y="110" textAnchor="middle">なくす</text>
      <text className="s" x="158" y="110" textAnchor="middle">AIに任せる</text>
      <text className="s k" x="222" y="110" textAnchor="middle">人が決める</text>
    </svg>
  );
}

// 自社の土台の図。真ん中のデータレイクのまわりを、ためる、磨く、使う、また、たまるが回る
const flyNodes = [
  { n: "01", t: "ためる", d: "声のメモ、会議、日々の判断", x: 360, y: 70 },
  { n: "02", t: "磨く", d: "週に1度、まとめ直す仕組み", x: 550, y: 260 },
  { n: "03", t: "使う", d: "AIが同じ基準で、調査や資料を進める", x: 360, y: 450 },
  { n: "04", t: "また、たまる", d: "使った結果と人の直しが、データレイクに戻る", x: 170, y: 260 },
];

function Flywheel() {
  const orbit = "M360 70 A190 190 0 1 1 359.9 70";
  return (
    <svg className="fly-svg" viewBox="90 0 540 520" role="img" aria-label="ひとつのデータレイクを真ん中に、ためる、磨く、使う、また、たまるが回り続ける図">
      <circle className="halo" cx="360" cy="260" r="128" />
      <circle className="halo" cx="360" cy="260" r="96" />
      <motion.path
        className="orbit"
        d={orbit}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />
      <path className="chev" d="M494.7 118.2 L498.6 129.9 L486.9 126.0 M501.8 394.7 L490.1 398.6 L494.0 386.9 M225.3 401.8 L221.4 390.1 L233.1 394.0 M218.2 125.3 L229.9 121.4 L226.0 133.1" />
      <path className="spoke" d="M360 78 V196 M542 260 H446 M360 442 V318 M178 260 H274" />
      {/* データレイク（データの基盤）を、重ねた層で描く */}
      <g className="core">
        <path d="M282 232 V288 A78 20 0 0 0 438 288 V232" />
        <path d="M282 251 A78 20 0 0 0 438 251 M282 270 A78 20 0 0 0 438 270" />
        <ellipse className="top" cx="360" cy="232" rx="78" ry="20" />
      </g>
      <text className="core-t" x="360" y="237" textAnchor="middle">データレイク</text>
      <text className="core-s" x="360" y="338" textAnchor="middle">会社の記録と判断を、まとめてためる場所</text>
      {flyNodes.map((node) => (
        <circle key={node.n} className="node" cx={node.x} cy={node.y} r="6" />
      ))}
      {/* 上下の名前は横書き、左右の名前は縦書き */}
      <text className="nt" x="360" y="44" textAnchor="middle"><tspan className="nn">01</tspan><tspan dx="8">ためる</tspan></text>
      <text className="nt" x="360" y="496" textAnchor="middle"><tspan className="nn">03</tspan><tspan dx="8">使う</tspan></text>
      <text className="nn" x="588" y="216" textAnchor="middle">02</text>
      <text className="nt" x="588" y="260" textAnchor="middle" writingMode="vertical-rl">磨く</text>
      <text className="nn" x="132" y="164" textAnchor="middle">04</text>
      <text className="nt" x="132" y="260" textAnchor="middle" writingMode="vertical-rl">また、たまる</text>
      <circle className="runner" r="4">
        <animateMotion dur="16s" repeatCount="indefinite" path={orbit} />
      </circle>
    </svg>
  );
}

export function AxLp() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="axlp">
      <div className="hero">
        {/* トップページと同じ家紋（剣梅紋）の透かし */}
        <div className="kamon" aria-hidden="true">
          <Image src="/logo/primary/logo-primary.svg" alt="" fill className="object-contain" priority />
        </div>
        <div className="wrap">
          <div>
            <p className="eyebrow rise-1">AX Support / Sapporo</p>
            <h1 className="rise-2"><span className="ph">AXの推進室を、</span><br /><span className="ph"><em>社外に</em>持ちませんか。</span></h1>
            <span className="stroke" aria-hidden="true"></span>
            <div className="rise-3">
            <p className="lead">AIを全社で進める専任の部署を、いまいる人だけでつくるのは簡単ではありません。<br />サムライウタリは、御社の<b>AX（AIによる組織変革）の推進室</b>として現場に入り、業務の流れ、人の役割、評価、経営の計画までを一緒に組み直します。北海道の中堅企業のための支援です。</p>
            <div className="cta">
              <a className="btn" href="#contact">まずは1時間、相談する</a>
              <a className="btn ghost" href="#process">進め方を見る</a>
            </div>
            <p className="hero-note">AIの開発、ツールの販売、単発の研修は行いません。</p>
            </div>
          </div>

          <div className="rise-4">
            <FlowDemo />
          </div>
        </div>
      </div>



      <div className="for">
        <ScrollFadeIn className="wrap">
          <span className="mono">For</span>
          <h2><span className="ph">地方の中堅企業のための、</span><span className="ph">AX支援です。</span></h2>
          <p>AIの定着を支える専門の会社は、東京の大企業を中心に増えてきました。私たちが向き合うのは、社員100名前後から数百名の、地方の会社です。専任の部署がなくても、いまいる人で進められる形に組み立てます。</p>
        </ScrollFadeIn>
      </div>


      <section id="why">
        <div className="wrap">
          <p className="sec-label"><b>01</b>なぜ、現場で止まるのか<i>/ Why</i></p>
          <h2><span className="ph">AIが止まる会社には、</span><span className="ph">3つの止まり方があります。</span></h2>
          <ScrollFadeIn className="stops">
            <div><span className="mono">Stop 1</span><h3>号令は出たが、具体策がない</h3><p>「AIを使え」と伝えたものの、どの業務で、何を目指すのかが決まっていない。</p></div>
            <div><span className="mono">Stop 2</span><h3>試したが、本番に進まない</h3><p>一部の社員が試して「便利そうだ」で終わり、業務のやり方は変わっていない。</p></div>
            <div><span className="mono">Stop 3</span><h3>やりたい人に、時間と権限がない</h3><p>意欲のある社員が本業の合間に進めていて、人も予算もついていない。</p></div>
          </ScrollFadeIn>
          <ScrollFadeIn className="cause">
            <span className="tag">共通の原因</span>
            <p>道具の問題ではありません。始める前に「誰が本番を決めるか」と「何をもって合格とするか」が決まっていないことです。</p>
          </ScrollFadeIn>
          <ScrollFadeIn className="facts">
            <div className="fact"><b><CountUp value={27.8} /><span className="u">%</span></b><p>生成AIを活用している北海道の企業の割合。全国は34.5%。</p></div>
            <div className="fact"><b><CountUp value={88.6} /><span className="u">%</span></b><p>活用している道内の中小企業のうち、「効果が出ている」と答えた割合。</p></div>
            <div className="fact"><b><CountUp value={38.5} /><span className="u">%</span></b><p>道内の中小企業が課題に挙げた「専門人材・ノウハウの不足」。性能より、体制と人に課題が集まっています。</p></div>
          </ScrollFadeIn>
          <p className="src">出典：帝国データバンク札幌支店「北海道・生成AIに関する企業の動向調査（2026年3月）」、同社「生成AIに関する企業の動向調査（2026年3月）」。<a href="https://www.tdb.co.jp/report/economic/20260610-genai-hokkaido/">調査の詳細</a></p>
        </div>
      </section>


      <section className="deep" id="ax">
        <div className="wrap">
          <p className="sec-label"><b>02</b>AXの中身<i>/ What</i></p>
          <h2><span className="ph">組織、生成AI、業務。</span><span className="ph">3つを分けずに、まとめて変えます。</span></h2>
          <ScrollFadeIn className="rings">
            <Rings />
            <div>
              <p className="rings-lead">研修の会社は人だけを、開発の会社は仕組みだけを、制度の会社は組織だけを扱います。AIが現場で使われる状態は、3つが重なったところにしか生まれません。</p>
              <p className="rings-note">3つの輪が重なる真ん中が、<b>AIで動く組織</b>です。</p>
            </div>
          </ScrollFadeIn>
          <div className="pillars">
            <Rise className="pillar" delay={0.00}>
              <p className="pillar-head"><span className="mono">A</span></p>
              <h3>組織を変える</h3>
              <div className="fig">
                <FigOrg />
                <p className="fig-cap">経営と現場のあいだに、推進役を正式に置く</p>
              </div>
              <p>推進役を正式に任命し、管理職と「変える仕事、試してよい範囲、失敗時の責任」を紙にします。AIで成果を出した人が報われるよう、評価項目の案までつくります。</p>
              <p className="keep">御社に残るもの</p>
              <ul><li>推進役の任命</li><li>運用ルール</li><li>評価項目の案</li><li>経営の1枚</li></ul>
            </Rise>
            <Rise className="pillar" delay={0.15}>
              <p className="pillar-head"><span className="mono">B</span></p>
              <h3>生成AIを使いこなす</h3>
              <div className="fig">
                <FigAi />
                <p className="fig-cap">読ませるもの、任せる範囲、合格の線を決める</p>
              </div>
              <p>AIは、教育が要る新人です。何を読ませ、どこまで任せ、どうなれば合格かを決めます。会議の記録や顧客とのやり取りなど、社内に流れている情報をAIが使える形にためます。</p>
              <p className="keep">御社に残るもの</p>
              <ul><li>仕事の説明書</li><li>AIエージェント</li><li>社内情報の資産化</li></ul>
            </Rise>
            <Rise className="pillar" delay={0.30}>
              <p className="pillar-head"><span className="mono">C</span></p>
              <h3>業務を組み直す</h3>
              <div className="fig">
                <FigWork />
                <p className="fig-cap">工程ごとに、なくす、AIに任せる、人が決めるを引き直す</p>
              </div>
              <p>業務を工程に分け、要らない工程を先になくし、人とAIの境界を決めます。新しいシステムが要る場合は、要件の整理と開発会社選びまでお手伝いします。</p>
              <p className="keep">御社に残るもの</p>
              <ul><li>業務の書き出し</li><li>人とAIの配置</li><li>要件の整理</li></ul>
            </Rise>
          </div>
        </div>
      </section>


      <section className="paper" id="diff">
        <div className="wrap">
          <p className="sec-label"><b>03</b>ちがい<i>/ Difference</i></p>
          <h2><span className="ph">使い方を教えて終わり、</span><span className="ph">にはしません。</span></h2>
          <ScrollFadeIn className="diff">
            <div className="diff-row head"><span className="k"></span><span className="a">よくあるAI支援</span><span className="b">サムライウタリのAX支援</span></div>
            <div className="diff-row"><span className="k">変える対象</span><span className="a">個人のスキル、1つの作業</span><span className="b">部門の業務の流れと、経営の計画</span></div>
            <div className="diff-row"><span className="k">手を動かす人</span><span className="a">支援会社が代わりにつくる</span><span className="b">御社の担当者ご本人。やり方が社内に残ります</span></div>
            <div className="diff-row"><span className="k">成果の測り方</span><span className="a">研修の回数、AIの利用率</span><span className="b">始める前に御社と決めた、業務の数字</span></div>
            <div className="diff-row"><span className="k">進む、やめる</span><span className="a">契約期間の終わりまで続く</span><span className="b">段階ごとに、続ける、対象を替える、やめるを御社が決める</span></div>
            <div className="diff-row"><span className="k">終わり方</span><span className="a">支援が続くことが前提</span><span className="b">卒業の条件を、最初にお見せします</span></div>
          </ScrollFadeIn>
          <ScrollFadeIn className="wont">
            <span className="tag">やらないこと</span>
            <span className="x">AIの開発</span><span className="x">ツールの販売</span><span className="x">単発の研修</span>
            <p>売りたい道具がないので、御社の業務から考えられます。人、時間、決める方がそろわない場合は、支援をおすすめせず、何がそろえば始められるかをお伝えします。</p>
          </ScrollFadeIn>
        </div>
      </section>


      <section id="process">
        <div className="wrap">
          <p className="sec-label"><b>04</b>進め方<i>/ Process</i></p>
          <h2><span className="ph">小さく証明してから、</span><span className="ph">広げます。</span></h2>
          <p className="sec-lead">最初から全社には広げません。1つの業務で出した数字とやり方を、次の範囲へ持っていきます。前の段階の条件がそろったときだけ、次へ進みます。</p>
          <div className="stairs">
            <Rise className="stair" delay={0.00}><div className="when">30<small>日</small></div><h3>1つの業務で証明する</h3><p>社内に説明できる数字を1つ出します。</p></Rise>
            <Rise className="stair" delay={0.12}><div className="when">90<small>日</small></div><h3>1つの部門のやり方にする</h3><p>1人の成果を、ルールと責任の線で部門に定着させます。</p></Rise>
            <Rise className="stair" delay={0.24}><div className="when">6<small>か月</small></div><h3>業務の流れと経営に入れる</h3><p>流れを1本組み直し、AIを来期の計画と予算に入れます。</p></Rise>
            <Rise className="stair" delay={0.36}><div className="when">1<small>年</small></div><h3>自社だけで回す</h3><p>私たちがいなくても、点検と改善が回ります。ここが卒業です。</p></Rise>
          </div>
          <ScrollFadeIn className="first">
            <div>
              <span className="tag">最初の一歩</span>
              <h3>お悩み相談（1時間）</h3>
              <p>AI活用のロードマップを引くための、最初の1時間です。いまの業務とお困りごとをうかがい、どこから、どの順で手をつけるかを一緒に整理します。AIをまだ入れていない段階でも大丈夫です。</p>
            </div>
            <ol>
              <li>いまの業務と、AIまわりで困っていることをうかがう</li>
              <li>AIで変えられそうな業務を、一緒に洗い出す</li>
              <li>何から、どの順で進めるか。ロードマップのたたき台を描く</li>
              <li>進める場合は、着手診断（1.5日）へ。御社にうかがい、30日の実証を始められる状態かを8つの項目で確かめ、その場で1つの業務を試作します</li>
            </ol>
          </ScrollFadeIn>
          <p className="grad"><b>卒業の条件の例：</b>週次と月次の点検が、私たちの同席なしで3か月続いた。推進役が後任を1人育て、後任が業務を1つAI化した。</p>
        </div>
      </section>


      <section className="kinari" id="native">
        <div className="wrap">
          <p className="sec-label"><b>05</b>私たちの実践<i>/ Practice</i></p>
          <h2><span className="ph">まず、自分たちの会社で</span><span className="ph">やっています。</span></h2>
          <p className="sec-lead">サムライウタリは、AIがあることを前提に仕事を組んでいる会社です。御社にお渡しする進め方は、自社の業務でも試しながら磨いています。</p>
          <ScrollFadeIn className="fly">
            <div className="fly-fig">
              <Flywheel />
              <ol className="fly-legend">
                {flyNodes.map((node) => (
                  <li key={node.n}><b>{node.n}</b><span>{node.t}</span>{node.d}</li>
                ))}
              </ol>
            </div>
            <div className="fly-text">
              <span className="tag">サムライウタリの土台</span>
              <h3><span className="ph">AIツールは、</span><span className="ph">どの会社でも買えます。</span><br /><span className="ph">差がつくのは、</span><span className="ph">自社にたまった</span><span className="ph">判断と文脈です。</span></h3>
              <p>代表の声のメモ、会議、日々の判断を、ひとつのデータレイクにためています。AIはそのデータレイクを読んでから動くので、調査も資料も、同じ基準で進みます。使った結果と人が直したところは、またデータレイクに戻ります。価値観、優先順位、最後の決定は、人が担います。</p>
              <ul>
                <li>AIが新しくなっても、たまった一次情報はそのまま渡せる</li>
                <li>人が増えても、同じ判断の基準を共有できる</li>
                <li>回すほど、任せられる範囲を広げていける</li>
              </ul>
              <p className="fly-note">データレイクの中身はお見せできませんが、この仕組みのつくり方は、そのまま御社にお渡しします。</p>
            </div>
          </ScrollFadeIn>
          <ScrollFadeIn className="case">
            <div className="case-head">
              <span className="tag">この土台の上で、毎日回っている例</span>
              <h3>声のメモから、今日やる3つまで</h3>
            </div>
            <motion.span
              className="case-line"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.6, ease: "easeInOut", delay: 0.3 }}
            />
            <ol className="case-steps">
              {caseSteps.map((step, i) => (
                <li key={step.verb} className={step.ai ? undefined : "human-only"}>
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  <h4>{step.verb}</h4>
                  <dl>
                    <dt className="c-ai">AI</dt>
                    <dd>{step.ai ?? "ここは、AIに任せません"}</dd>
                    <dt className="c-hito">人</dt>
                    <dd>{step.human}</dd>
                  </dl>
                  <p className="out"><span>出てきたもの</span>{step.out}</p>
                </li>
              ))}
            </ol>
          </ScrollFadeIn>
          <ScrollFadeIn className="case-nums">
            <div className="fact"><b><CountUp value={47} digits={0} /><span className="u">件</span></b><p>ある1日に、音声の記録からデータレイクに残した判断と気づき。</p></div>
            <div className="fact"><b><CountUp value={3} digits={0} /><span className="u">つ</span></b><p>平日の朝に届く、今日やること。多くは並べません。</p></div>
            <div className="fact"><b>毎朝</b><p>記録の取り込みと、止まっている仕事の見回りが、自動で動きます。</p></div>
          </ScrollFadeIn>
          <ScrollFadeIn className="native">
            <div className="pts">
              <div><h3>AIと働くことが、当たり前の世代です</h3><p>代表は1997年生まれ。これまで約500名の大学生と若手社会人の育成に関わってきました。必要な場面では、基準を満たした若手がプロジェクトに加わります。</p></div>
              <div><h3>うまくいかなかったことも、お渡しします</h3><p>どの業務は任せられ、どこで人の確認が要ったか。自社で試した記録を、そのまま支援の材料にしています。</p></div>
              <p className="early">どれも、始めたばかりの仕組みです。時間がどれだけ減ったかは、測ってからここに載せます。</p>
            </div>
          </ScrollFadeIn>
        </div>
      </section>


      <section id="works">
        <div className="wrap">
          <p className="sec-label"><b>06</b>これまでの仕事<i>/ Works</i></p>
          <h2><span className="ph">AI、組織、育成。</span><span className="ph">それぞれの現場で担当してきました。</span></h2>
          <ScrollFadeIn className="works">
            <div className="work"><span className="mono">AIの実装</span><div className="big">4時間 <i>→</i> 10分</div><p>ライブ配信事務所グループ。売上の算出ルールを整理し、生成AIを使って経営管理のアプリを開発。月次の集計を自動化し、運用の体制まで整えました。</p></div>
            <div className="work"><span className="mono">組織・人事</span><div className="big">約1年で<br />新制度へ</div><p>サイン・看板の大手メーカー。中期経営計画に合わせて等級、評価、報酬の制度と教育体系の見直しを支援しました。</p></div>
            <div className="work"><span className="mono">人材育成</span><div className="big">全8回<br />16時間</div><p>コンサルティング会社のDX研修をゼロから設計。受講者が、実際に動くツールと業務の成果物を完成させました。</p></div>
          </ScrollFadeIn>
          <ScrollFadeIn className="honest">
            <b>私たちは、駆け出しの会社です。</b>
            上は、代表の藤野がこれまでに担当してきた仕事です。AX支援としての事例は、これからご一緒する会社とつくっていきます。だから最初の2社には、藤野が直接入ります。目指しているのは、北海道で、ゆくゆくは地方で、いちばん頼られるAXの会社です。
          </ScrollFadeIn>
        </div>
      </section>


      <section className="paper" id="person">
        <div className="wrap">
          <p className="sec-label"><b>07</b>担当<i>/ Person</i></p>
          <ScrollFadeIn className="person">
            <h3>藤野 悠生<small>YUKI FUJINO ／ 代表取締役</small></h3>
            <dl>
              <dt>学び</dt><dd>広島大学 経済学部 卒業。東京大学 松尾・岩澤研究室「AXエバンジェリスト講座（AXEL）」修了（2026年12月）</dd>
              <dt>仕事</dt><dd>2023年から経営コンサルタントとして、製薬、自動車、保険、人材育成の大手企業で、新規事業の構想から事業化の判断までを支援</dd>
              <dt>経営</dt><dd>大学卒業後に独立。2024年、札幌で株式会社サムライウタリを設立</dd>
              <dt>育成</dt><dd>学生時代から6年以上、地方の大学生と若手社会人の起業とキャリアを支援</dd>
            </dl>
          </ScrollFadeIn>
        </div>
      </section>

      <p className="closing">
        AIを入れた会社から、<em>AIで動く</em>会社へ。
      </p>
    </div>
    </MotionConfig>
  );
}
