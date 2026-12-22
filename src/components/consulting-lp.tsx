import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Bot,
  ChartColumn,
  ChevronDown,
  Compass,
  Lightbulb,
  ListChecks,
  Megaphone,
  Network,
  Search,
  Target,
  UserRoundSearch,
} from "lucide-react";
import { ScrollFadeIn } from "./scroll-fade-in";
import { FlowArrow, IconCircle, SectionLabel, interFont, serifFont } from "./ui-parts";

type Area = { icon: LucideIcon; name: string; lead: string; detail: string };

const businessAreas: Area[] = [
  {
    icon: Lightbulb,
    name: "事業開発",
    lead: "新しい事業や商品をつくる",
    detail: "市場と顧客の調査、事業モデルの検討、最初の顧客獲得まで。",
  },
  {
    icon: Megaphone,
    name: "マーケティング・営業",
    lead: "いまある事業の売上を伸ばす",
    detail: "Web広告、営業の仕組みづくり、販路と協業先の開拓。",
  },
];

const organizationAreas: Area[] = [
  {
    icon: Network,
    name: "組織・人事の設計",
    lead: "事業の計画から逆算して決める",
    detail: "人員計画、等級・評価などの制度の見直し。",
  },
  {
    icon: UserRoundSearch,
    name: "採用・育成",
    lead: "決めた計画に沿って、人を採り、育てる",
    detail: "採用の進め方づくり、若手の育成、研修の設計。",
  },
];

const aiUses = [
  {
    side: "事業側での使い方",
    detail: "生成AIを組み込んだ新しいサービスや商品の検討。営業やマーケティングの判断を助ける仕組みづくり。",
  },
  {
    side: "組織側での使い方",
    detail: "生成AIの導入と、社内に定着させるまでの支援。集計などの業務の自動化、使いこなすための研修。",
  },
];

const steps: { icon: LucideIcon; name: string }[] = [
  { icon: Search, name: "現状の把握" },
  { icon: Target, name: "課題の特定" },
  { icon: Compass, name: "解決の方向性" },
  { icon: ChartColumn, name: "目標と指標" },
  { icon: ListChecks, name: "実行計画" },
];

/** result が null の事例は、結果が未確定のため「結果」の行を表示しない */
const cases: { area: string; client: string; theme: string; issue: string; action: string; result: string | null }[] = [
  {
    area: "事業開発",
    client: "人材育成・出版の大手企業",
    theme: "新規事業2テーマの顧客ニーズ検証",
    issue: "中期経営計画で成長戦略の要に据えた新規事業を、社長直下のチームで管理職が中心となって検討していた。ただ、2つのテーマとも、顧客の課題と解決策が仮説のままだった。",
    action: "使い手と買い手それぞれへのインタビューを設計し、想定顧客24名にヒアリング。結果を分析して報告書にまとめた。",
    result: "2テーマそれぞれの、狙うべき顧客と導入の進め方を提言。競合の分析と合わせて、役員合宿の討議資料になった。検証後は、うち1テーマの事業推進に、PMとして継続して入っている。",
  },
  {
    area: "マーケティング・営業",
    client: "中堅の太陽光発電の施工・販売会社",
    theme: "Web集客をゼロから立ち上げ",
    issue: "営業は訪問販売が中心で、Webから見込み客を獲得し、成約につなげた実績がなかった。",
    action: "Google・Yahoo・Metaの広告を責任者として運用。訴求案、LP、ABテストまで担当。",
    result: "Webで見込み客を獲得し、成約まで至る事例をゼロからつくった。",
  },
  {
    area: "組織・人事の設計",
    client: "サイン・看板の大手メーカー",
    theme: "単線型から複線型へのキャリアパス改革",
    issue: "管理職に昇進する以外のキャリアの道がなく、出世を望まない技術職が生まれていた。",
    action: "管理職以外の道も選べるよう、キャリアパスを単線型から複線型に転換。あわせて各等級に求めるスキル要件を整理し、必要な研修まで拡充した。",
    result: "約1年で、新しい制度と教育の仕組みを整備。現在は試験的に運用しながら、切り替えを進めている。",
  },
  {
    area: "採用・育成",
    client: "自動車メーカーのグループ会社",
    theme: "新卒採用の戦略設計",
    issue: "前年度から新卒の入社数が減っていたが、戦略も対策も打てていなかった。",
    action: "各部門へのヒアリングで採用の流れを見える化。求める人物像と採用基準を整理し、市場と競合の調査をもとに施策プランを設計。",
    result: "策定したプランをもとに、人事部が現場で施策を進めている。",
  },
  {
    area: "採用・育成",
    client: "経営・ファイナンスを学ぶ教育事業（北海道拠点）",
    theme: "大学生・若手社会人の育成",
    issue: "地方には、学生が起業・経営などのビジネススキルや、将来のキャリア設計を学べる場がほとんどない。",
    action: "経営の基礎、ファイナンス、キャリア設計のプログラムを提供し、一人ひとりにコーチング。運営チーム4名のマネジメントも担当。",
    result: "これまでに支援した大学生・若手社会人は約500名。",
  },
  {
    area: "AIの活用",
    client: "中堅ベンチャーのコンサルティング会社",
    theme: "社内DXを担う人材を育てる研修",
    issue: "全社方針として社内のDXを進めたかったが、推進を担える担当者がいなかった。",
    action: "全8回・16時間の研修をゼロから設計し、教材づくりとワークショップの進行まで担当した。",
    result: "受講者が、実際に動くツールと業務の成果物を完成させた。",
  },
  {
    area: "AIの活用",
    client: "ライブ配信事務所グループ",
    theme: "経営管理ダッシュボードの開発",
    issue: "月次の集計に毎回4時間かかり、経営判断に使う数字がすぐに見られなかった。",
    action: "売上の算出ルールを整理し直し、データを突き合わせて検証。生成AIを活用し、キャッシュフローや事業のドライバーとなる数値を一覧できる経営管理ダッシュボードのアプリを開発。集計を自動化し、運用の体制まで整えた。",
    result: "月次の集計が4時間から10分以内になり、経営・事業の数字を毎月すぐ確認して判断できるようになった。",
  },
];

const career: { label: string; title: string; period?: string; body: string[]; points?: string[]; after?: string }[] = [
  {
    label: "実行する",
    title: "自分で事業を立ち上げ、経営している",
    body: [
      "大学卒業後に独立し、若手起業家・フリーランス向けのシェアハウスを広島で創業しました。2022年からは、経営・ファイナンスを学ぶ教育事業の北海道拠点をゼロから立ち上げ、事業構想、SNSでの集客、運営チーム4名のマネジメントまでを、業務委託の責任者として担っています。2024年に株式会社サムライウタリを設立しました。",
      "支援先でも、手を動かすところまで担当します。太陽光発電会社ではWeb広告とLP改善を責任者として運用しました。ある企業では、生成AIを活用して経営管理ダッシュボードのアプリを開発し、月次の経営指標の集計を4時間から10分に短縮しました。構想から開発・運用の立ち上げまで担当しています。",
    ],
  },
  {
    label: "戦略をつくる",
    title: "コンサルティングファームと協業し、大手企業の事業開発を支援",
    period: "2023年〜",
    body: [
      "経営コンサルタントとして、製薬・自動車・保険・人材育成の大手企業で、事業の構想から事業化の判断までを支援してきました。",
    ],
    points: [
      "構想：ヘルスケア領域の新規事業で、市場と競合の参入構造を分析し、事業コンセプトと収益モデルを策定。役員合宿の討議資料に",
      "顧客検証：新規事業2テーマで、想定顧客24名へのヒアリングを設計・実施し、狙うべき顧客と導入の進め方を提言",
      "事業モデル設計：製薬会社の新サービスで、コンセプトの検証から事業モデル、市場投入の戦略までを設計",
      "顧客開拓：地域共創型の新規事業で、全国281自治体の施策と交付金を調査し、営業先の選定とアプローチ設計の土台に",
      "事業推進：顧客検証を担当した新規事業で、検証後の事業推進をPMとして支援（2026年11月から）",
    ],
    after: "専務・事業部長クラスとの論点整理や合意形成も担当してきました。",
  },
  {
    label: "若手を育てる",
    title: "6年以上、地方の大学生・若手社会人の起業とキャリアを支援してきた",
    body: [
      "広島大学在学中から、地方の大学生・若手社会人の挑戦を支えてきました。現在は北海道の教育事業で受講生一人ひとりに伴走し、起業やフリーランスとしての独立、外資系コンサルティングファームや大手人材企業への就職を支援しています。これまでに支援した人数は約500名にのぼります。",
    ],
  },
];

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2
      className="text-2xl md:text-[32px] font-normal leading-[1.6] tracking-[0.04em] mb-10 md:mb-14 text-[#123563]"
      style={serifFont}
    >
      {children}
    </h2>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[720px] text-[15px] md:text-[16px] leading-[2] text-[#1c1e2b]/80 mb-10 md:mb-12" style={serifFont}>
      {children}
    </p>
  );
}

function LpHero() {
  return (
    <section className="pt-[150px] md:pt-[200px] pb-[90px] md:pb-[130px] px-6 md:px-[60px] bg-[#123563] text-center">
      <div className="max-w-[900px] mx-auto">
        <p className="mb-6 text-[13px] tracking-[0.3em] text-[#e8dfc9]" style={serifFont}>
          経営企画支援
        </p>
        <h1
          className="text-[24px] md:text-[44px] font-normal leading-[1.6] tracking-[0.06em] text-white mb-7"
          style={serifFont}
        >
          絵に描いた餅で
          <br className="md:hidden" />
          終わらせず、
          <br />
          戦略から実行まで
          <br className="md:hidden" />
          一気通貫で支援します。
        </h1>
        <p className="text-[15px] md:text-[18px] leading-[1.9] text-white/90 mb-10" style={serifFont}>
          通常業務ではない、新しい試みのプロジェクトを、
          <br className="hidden md:block" />
          計画づくりから実行まで引き受けます。
        </p>
        <a
          href="#contact"
          className="inline-block px-10 py-4 text-[14px] tracking-[0.15em] bg-[#e8dfc9] text-[#123563] hover:bg-white transition-colors"
          style={serifFont}
        >
          まずは話を聞く
        </a>
      </div>
    </section>
  );
}

function AreaColumn({ title, direction, areas }: { title: string; direction: string; areas: Area[] }) {
  return (
    <div className="border-t-2 border-[#123563] pt-5">
      <p className="text-[20px] font-medium text-[#123563] m-0" style={serifFont}>
        {title}
      </p>
      <p className="mt-1 mb-2 text-[13px] text-[#1c1e2b]/70" style={serifFont}>
        {direction}
      </p>
      <ul className="list-none m-0 p-0">
        {areas.map((area) => (
          <li key={area.name} className="flex items-start gap-5 py-6 border-b border-[#123563]/15">
            <IconCircle icon={area.icon} dark={false} />
            <div>
              <p className="text-[17px] font-medium text-[#123563] leading-[1.5] mb-1" style={serifFont}>
                {area.name}
              </p>
              <p className="text-[14px] text-[#8b2500] mb-1" style={serifFont}>
                {area.lead}
              </p>
              <p className="text-[14px] leading-[1.8] text-[#1c1e2b]/75 m-0" style={serifFont}>
                {area.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 対応領域の全体像。頂点＝経営、左右＝事業側と組織側、底辺＝AIの活用 */
function AreasDiagram() {
  const ink = "#123563";
  const accent = "#8b2500";
  const jp = serifFont.fontFamily;
  const en = interFont.fontFamily;
  // 三角形：頂点 (200,56)、底辺 y=416、底辺の半幅 170
  const half = (y: number) => ((y - 56) / 360) * 170;
  const rules = [126, 256, 356, 416];
  const cells = [
    { x: 160, y: 212, no: "01", en: "BIZ DEV", jp: ["事業開発"] },
    { x: 243, y: 212, no: "03", en: "DESIGN", jp: ["組織・人事"] },
    { x: 140, y: 294, no: "02", en: "MARKETING", jp: ["マーケティング", "営業"] },
    { x: 260, y: 294, no: "04", en: "TALENT", jp: ["採用・育成"] },
  ];
  return (
    <figure className="m-0 mb-14 md:mb-16">
      <svg
        viewBox="0 0 400 440"
        role="img"
        aria-label="対応領域の全体像。経営を頂点に、事業側（事業開発、マーケティング・営業）と組織側（組織・人事の設計、採用・育成）があり、AIの活用が両方を支える。"
        className="block w-full max-w-[540px] mx-auto"
      >
        {/* 外へ伸びる補助線 */}
        <g stroke={ink} strokeOpacity="0.28" strokeWidth="0.6" strokeDasharray="2 4">
          {rules.map((y) => (
            <g key={y}>
              <line x1="6" y1={y} x2={200 - half(y) - 4} y2={y} />
              <line x1={200 + half(y) + 4} y1={y} x2="394" y2={y} />
            </g>
          ))}
        </g>

        {/* 頂点＝経営 */}
        <text x="200" y="20" textAnchor="middle" fill={accent} fontSize="9" letterSpacing="4" style={{ fontFamily: en, fontWeight: 600 }}>
          MANAGEMENT
        </text>
        <text x="200" y="42" textAnchor="middle" fill={ink} fontSize="14" letterSpacing="6" style={{ fontFamily: jp }}>
          経営
        </text>
        <path d={`M200 56 L${200 + half(126)} 126 L${200 - half(126)} 126 Z`} fill={accent} />

        {/* 外形と区切り線 */}
        <path d="M200 56 L370 416 L30 416 Z" fill="none" stroke={ink} strokeWidth="1" />
        <g stroke={ink} strokeWidth="0.8">
          <line x1={200 - half(256)} y1="256" x2={200 + half(256)} y2="256" />
          <line x1="200" y1="126" x2="200" y2="356" />
        </g>

        {/* 左右の見出し */}
        <text x="136" y="150" textAnchor="end" fill={accent} fontSize="8.5" letterSpacing="2.5" style={{ fontFamily: en, fontWeight: 600 }}>
          BUSINESS
        </text>
        <text x="130" y="168" textAnchor="end" fill={ink} fontSize="13" letterSpacing="3" style={{ fontFamily: jp }}>
          事業側
        </text>
        <text x="264" y="150" fill={accent} fontSize="8.5" letterSpacing="2.5" style={{ fontFamily: en, fontWeight: 600 }}>
          ORGANIZATION
        </text>
        <text x="270" y="168" fill={ink} fontSize="13" letterSpacing="3" style={{ fontFamily: jp }}>
          組織側
        </text>

        {/* 4つの領域 */}
        {cells.map((cell) => (
          <g key={cell.no} textAnchor="middle">
            <text x={cell.x} y={cell.y} fill={accent} fontSize="7" letterSpacing="1.5" style={{ fontFamily: en, fontWeight: 600 }}>
              {`${cell.no}  ${cell.en}`}
            </text>
            {cell.jp.map((line, k) => (
              <text key={line} x={cell.x} y={cell.y + 19 + k * 16} fill={ink} fontSize="12.5" letterSpacing="0.5" style={{ fontFamily: jp }}>
                {line}
              </text>
            ))}
          </g>
        ))}

        {/* 底辺＝AIの活用 */}
        <path d={`M${200 - half(356)} 356 L${200 + half(356)} 356 L370 416 L30 416 Z`} fill={ink} />
        <text x="200" y="380" textAnchor="middle" fill="#e8dfc9" fontSize="7.5" letterSpacing="3" style={{ fontFamily: en, fontWeight: 600 }}>
          AI ENABLEMENT
        </text>
        <text x="200" y="401" textAnchor="middle" fill="#ffffff" fontSize="14" letterSpacing="4" style={{ fontFamily: jp }}>
          AIの活用
        </text>
      </svg>
    </figure>
  );
}

function Areas() {
  return (
    <section className="py-[90px] md:py-[130px] px-6 md:px-[60px] bg-white">
      <div className="max-w-[1000px] mx-auto">
        <ScrollFadeIn>
          <SectionLabel>お任せいただけること</SectionLabel>
          <Heading>
            事業と組織の両面から、
            <br />
            新しい試みのプロジェクトを引き受けます。
          </Heading>
          <Lead>
            やりたいことはあるのに、社内に前例がなく、任せられる人がいない。そんなテーマを引き受け、社長・社員・若手を巻き込みながら形にします。事業の勝ち筋を描くことと、それを実行できる組織を整えること。この2つを分けずに扱います。
          </Lead>
          <AreasDiagram />
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-10">
            <AreaColumn title="事業側" direction="外に向かう仕事（顧客・市場・競合）" areas={businessAreas} />
            <AreaColumn title="組織側" direction="内に向かう仕事（社員・チーム・仕組み）" areas={organizationAreas} />
          </div>
          <div className="mt-10 bg-[#123563] text-white p-6 md:p-8">
            <div className="flex items-center gap-4 mb-5">
              <IconCircle icon={Bot} />
              <div>
                <p className="text-[18px] font-medium m-0" style={serifFont}>
                  AIの活用
                </p>
                <p className="text-[13px] text-[#e8dfc9] m-0" style={serifFont}>
                  事業側と組織側の両方にまたがるテーマ
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
              {aiUses.map((use) => (
                <div key={use.side} className="border-t border-white/30 pt-4">
                  <p className="text-[15px] font-medium text-[#e8dfc9] mb-1" style={serifFont}>
                    {use.side}
                  </p>
                  <p className="text-[14px] leading-[1.8] text-white/85 m-0" style={serifFont}>
                    {use.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-[90px] md:py-[130px] px-6 md:px-[60px] bg-[#faf8f3]">
      <div className="max-w-[1000px] mx-auto">
        <ScrollFadeIn>
          <SectionLabel>進め方</SectionLabel>
          <Heading>最初の3か月で、戦略とロードマップをつくります。</Heading>
          <Lead>次の5つをまとめ、その後の進め方を一緒に決めます。4か月目からは、決めた計画の実行に入ります。</Lead>
          <ol className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-start gap-3 md:gap-2 list-none m-0 p-0">
            {steps.map((step, i) => (
              <li key={step.name} className="contents">
                <div className="flex md:flex-col items-center md:text-center gap-4 md:gap-3">
                  <IconCircle icon={step.icon} dark={false} />
                  <div>
                    <p className="text-[12px] tracking-[0.2em] text-[#8b2500] mb-1" style={interFont}>
                      {`STEP ${i + 1}`}
                    </p>
                    <p className="text-[16px] font-medium text-[#123563] m-0" style={serifFont}>
                      {step.name}
                    </p>
                  </div>
                </div>
                {i < steps.length - 1 && <FlowArrow dark={false} className="ml-3 md:ml-0 md:mt-3.5" />}
              </li>
            ))}
          </ol>
          <div className="mt-14 md:mt-16 border-l-2 border-[#8b2500] pl-6">
            <p className="text-[20px] md:text-[26px] leading-[1.7] tracking-[0.04em] text-[#123563] mb-4" style={serifFont}>
              答えのない問いを、一緒に考え、
              <br className="md:hidden" />
              一緒に実行する。
            </p>
            <p className="max-w-[720px] text-[15px] leading-[2] text-[#1c1e2b]/80 m-0 [word-break:auto-phrase]" style={serifFont}>
              助言だけで終わらせず、実行まで入ります。ゴールは、私たちがいなくても回る状態です。そのために、ノウハウはすべてお渡しし、動かせる人を社内に残します。必要な場面では、基準を満たした若手人材がプロジェクトに加わります。
            </p>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}

function Cases() {
  const rows: { label: string; key: "issue" | "action" | "result" }[] = [
    { label: "課題", key: "issue" },
    { label: "やったこと", key: "action" },
    { label: "結果", key: "result" },
  ];
  return (
    <section className="py-[90px] md:py-[130px] px-6 md:px-[60px] bg-[#123563]">
      <div className="max-w-[1000px] mx-auto">
        <ScrollFadeIn>
          <SectionLabel dark>事例</SectionLabel>
          <h2
            className="text-2xl md:text-[32px] font-normal leading-[1.6] tracking-[0.04em] mb-10 md:mb-14 text-white"
            style={serifFont}
          >
            領域ごとの事例
          </h2>
          <ul className="list-none m-0 p-0 border-t border-white/30">
            {cases.map((item) => (
              <li key={item.theme} className="py-8 border-b border-white/20">
                <p className="text-[13px] tracking-[0.1em] text-[#e8dfc9] mb-2" style={serifFont}>
                  {item.area}
                </p>
                <p className="text-[17px] md:text-[19px] font-medium leading-[1.6] text-white mb-5" style={serifFont}>
                  <span className="block md:inline">{item.client}</span>
                  <span className="hidden md:inline mx-2 text-white/40">｜</span>
                  <span className="block md:inline">{item.theme}</span>
                </p>
                <dl className="grid md:grid-cols-[110px_1fr] gap-x-4 gap-y-1 md:gap-y-3 m-0">
                  {rows
                    .filter((row) => item[row.key] !== null)
                    .map((row) => (
                    <div key={row.key} className="contents">
                      <dt className="text-[13px] text-[#e8dfc9] mt-2 md:mt-0" style={serifFont}>
                        {row.label}
                      </dt>
                      <dd className="m-0 text-[14px] md:text-[15px] leading-[1.9] text-white/85 [word-break:auto-phrase]" style={serifFont}>
                        {item[row.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </ScrollFadeIn>
      </div>
    </section>
  );
}

const education = [
  "広島大学 経済学部 卒業",
  "東京大学 松尾・岩澤研究室「AXエバンジェリスト講座（AXEL）」修了（2026年12月）",
];

const strengths = [
  {
    label: "実行力",
    body: "大学卒業後すぐに独立。起業家として自ら事業を立ち上げ、動かしてきました。",
  },
  {
    label: "論理的思考力",
    body: "東京のコンサルティングファームとの協業を通じて、磨いてきました。",
  },
  {
    label: "若手育成・マネジメント",
    body: "学生時代から6年以上、地方大学生の起業・キャリア支援を続けています。",
  },
];

function Person() {
  return (
    <section id="fujino" className="py-[90px] md:py-[130px] px-6 md:px-[60px] bg-white">
      <div className="max-w-[1000px] mx-auto">
        <ScrollFadeIn>
          <SectionLabel>PM・コンサルタント</SectionLabel>
          <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/fujino.webp"
              alt="藤野 悠生"
              className="w-[160px] h-[200px] md:w-[200px] md:h-[250px] object-cover shrink-0"
            />
            <div>
              <h2 className="text-[28px] md:text-[34px] font-normal tracking-[0.08em] text-[#123563] mb-1" style={serifFont}>
                藤野 悠生
              </h2>
              <p className="text-[13px] tracking-[0.1em] text-[#1c1e2b]/60 mb-3 [word-break:auto-phrase]" style={serifFont}>
                ふじの ゆうき ／ 株式会社サムライウタリ 代表取締役
              </p>
              <ul className="list-none m-0 mb-6 p-0 space-y-1">
                {education.map((line) => (
                  <li key={line} className="text-[13px] leading-[1.8] text-[#1c1e2b]/70" style={serifFont}>
                    {line}
                  </li>
                ))}
              </ul>
              <p className="max-w-[560px] text-[15px] md:text-[16px] leading-[2] text-[#1c1e2b]/80 mb-5 [word-break:auto-phrase]" style={serifFont}>
                3つの経験から培った力で、プロジェクトを動かします。
              </p>
              <div className="max-w-[600px] border-t border-[#123563]/15">
                {strengths.map((item, i) => {
                  const chapter = career[i];
                  return (
                    <details key={item.label} className="group border-b border-[#123563]/15 last:border-b-0">
                      <summary className="flex items-start gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <div className="flex-1">
                          <p className="text-[15px] md:text-[16px] font-medium tracking-[0.06em] text-[#123563] mb-1" style={serifFont}>
                            {item.label}
                          </p>
                          <p className="m-0 text-[14px] md:text-[15px] leading-[1.9] text-[#1c1e2b]/75" style={serifFont}>
                            {item.body}
                          </p>
                        </div>
                        <span className="shrink-0 mt-1 flex items-center gap-1.5 text-[12px] tracking-[0.1em] text-[#8b2500]" style={serifFont}>
                          <span className="group-open:hidden">詳しく</span>
                          <span className="hidden group-open:inline">閉じる</span>
                          <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden />
                        </span>
                      </summary>
                      <div className="pb-6 pl-4 border-l-2 border-[#8b2500]/60">
                        <p className="text-[15px] md:text-[16px] font-medium leading-[1.7] text-[#123563] mb-3" style={serifFont}>
                          {chapter.title}
                          {chapter.period && (
                            <span className="ml-3 text-[12px] font-normal text-[#1c1e2b]/60">{chapter.period}</span>
                          )}
                        </p>
                        {chapter.body.map((text) => (
                          <p key={text} className="text-[14px] leading-[1.9] text-[#1c1e2b]/80 mb-3 last:mb-0" style={serifFont}>
                            {text}
                          </p>
                        ))}
                        {chapter.points && (
                          <ul className="list-disc pl-5 my-3 space-y-1.5">
                            {chapter.points.map((point) => (
                              <li key={point} className="text-[14px] leading-[1.8] text-[#1c1e2b]/80" style={serifFont}>
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}
                        {chapter.after && (
                          <p className="text-[14px] leading-[1.9] text-[#1c1e2b]/80 m-0" style={serifFont}>
                            {chapter.after}
                          </p>
                        )}
                      </div>
                    </details>
                  );
                })}
              </div>
              <a
                href="https://youcandoit.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-6 text-[14px] tracking-[0.04em] text-[#123563] underline underline-offset-4 decoration-[#123563]/30 hover:decoration-[#123563] transition-colors"
                style={serifFont}
              >
                藤野の経歴と、これまでの仕事を詳しく見る
                <ArrowRight className="w-4 h-4" aria-hidden />
              </a>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}

export function ConsultingLp() {
  return (
    <>
      <LpHero />
      <Areas />
      <Process />
      <Cases />
      <Person />
    </>
  );
}
