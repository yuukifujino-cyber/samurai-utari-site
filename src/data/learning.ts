// AX動画講座（/learning）に並べる動画と、これから公開する章の一覧。
// 動画ファイルは public/learning/ に置き、src にそのパス（/learning/〇〇.mp4）を書く。
// src が空の間は、その動画は「準備中」の枠で出る。

export type Lesson = {
  /** 章の中の番号（1から）。 */
  no: number;
  title: string;
  /** 見た人ができるようになること。 */
  goal?: string;
  /** 動画ファイルのパス。例：/learning/01-01.mp4 */
  src?: string;
  /** 動画が始まる前に出す画像のパス。 */
  poster?: string;
  /** 長さの表示。例：7分36秒 */
  length?: string;
};

export const freeChapter = {
  no: 1,
  title: "AX（AIトランスフォーメーション）とは：AIで仕事が変わる、の意味",
  goal: "AIに任せる所と人が持つ所を、自分の言葉で説明できる",
};

export const freeLessons: Lesson[] = [
  { no: 1, title: "この講座の地図と、半年後の姿" },
  { no: 2, title: "AIの「活用」と「AX」のちがい：使うと、業務を作り直す" },
  { no: 3, title: "よくある3つの思いこみ：うちは小さい、人も金も要る、仕事を奪われる" },
  { no: 4, title: "AI推進室（AI推進の担当）の役割と、最初の一歩" },
];

/** これから公開する章（題だけ）。 */
export const comingChapters: { no: number; title: string }[] = [
  { no: 2, title: "生成AI（LLM）の仕組みと、得意と苦手" },
  { no: 3, title: "プロンプト（AIへの指示）の基本" },
  { no: 4, title: "プロンプトの応用：業務で使うテンプレートを作る" },
  { no: 5, title: "セキュリティ：情報漏えいを防いで、安全に使う" },
  { no: 6, title: "AIポリシーを策定する：全社で安全にAIを使うための決まり" },
  { no: 7, title: "業務フローを分解し、AI化する業務を選ぶ" },
  { no: 8, title: "AIエージェントに業務を任せる：手順を自分で進めてくれるAI" },
  { no: 9, title: "ワークフロー自動化：定型の作業を、自動で回す" },
  { no: 10, title: "バイブコーディング：AIに言葉で頼んで、業務の道具を作る" },
  { no: 11, title: "AI推進室として、人と組織を動かす" },
  { no: 12, title: "効果測定とナレッジ共有：測って、残して、全社に広げる" },
];

/** 4本すべてに動画が入ったか。入るまでは、検索エンジンに載せない。 */
export const allLessonsReady = freeLessons.every((l) => Boolean(l.src));

/** 題を「：」と「、」の後ろで分ける。分けた所でだけ折り返すようにして、単語の途中で切れないようにする。 */
export function phrases(text: string): string[] {
  return text.split(/(?<=[：、])/);
}
