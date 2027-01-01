// 動画講座の会員（/learning）。登録の保存先は Notion のデータベース。
// サーバー側だけで使う（トークンを使うので、"use client" のファイルから読み込まない）。
//
// Vercel に入れる値：
//   NOTION_MEMBERS_TOKEN … Notion の内部インテグレーションのトークン
//   NOTION_MEMBERS_DB    … 会員のデータベースの ID
// 値がない時：本番では登録を受け付けない。プレビューと手元では「お試し」として、保存せずに通す。
import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN = process.env.NOTION_MEMBERS_TOKEN ?? "";
const DB = process.env.NOTION_MEMBERS_DB ?? "";
const IS_PRODUCTION = process.env.VERCEL_ENV === "production";

export const MEMBER_COOKIE = "su_member";
/** 会員の印を覚えておく期間（180日）。 */
export const MEMBER_COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

/** 登録を保存できる状態か。 */
export const memberStoreReady = Boolean(TOKEN && DB);
/** 保存先がなく、本番でもない時は、保存せずに通す（見た目と流れの確認用）。 */
export const memberTrialMode = !memberStoreReady && !IS_PRODUCTION;

function secret(): string {
  return process.env.MEMBER_COOKIE_SECRET || TOKEN || (IS_PRODUCTION ? "" : "preview-only");
}

function sign(id: string): string {
  return createHmac("sha256", secret()).update(id).digest("hex").slice(0, 40);
}

/** ブラウザに渡す会員の印（ID と、書き換えを見破るための署名）。 */
export function memberCookieValue(id: string): string {
  return `${id}.${sign(id)}`;
}

/** ブラウザから来た印が、こちらで出したものかを確かめる。 */
export function isValidMemberCookie(value: string | undefined): boolean {
  if (!value || !secret()) return false;
  const dot = value.lastIndexOf(".");
  if (dot <= 0) return false;
  const id = value.slice(0, dot);
  const given = Buffer.from(value.slice(dot + 1));
  const expected = Buffer.from(sign(id));
  return given.length === expected.length && timingSafeEqual(given, expected);
}

async function notion(path: string, body: unknown): Promise<Response> {
  return fetch(`https://api.notion.com/v1/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
}

/** メールアドレスで会員を探す。いれば ID、いなければ null。 */
export async function findMemberByEmail(email: string): Promise<string | null> {
  if (memberTrialMode) return null;
  const res = await notion(`databases/${DB}/query`, {
    filter: { property: "メール", email: { equals: email } },
    page_size: 1,
  });
  if (!res.ok) throw new Error(`会員の検索に失敗（${res.status}）`);
  const data = (await res.json()) as { results?: { id: string }[] };
  return data.results?.[0]?.id ?? null;
}

/** 会員を1件つくり、ID を返す。 */
export async function createMember(input: { company: string; name: string; email: string }): Promise<string> {
  if (memberTrialMode) return "trial";
  const res = await notion("pages", {
    parent: { database_id: DB },
    properties: {
      お名前: { title: [{ text: { content: input.name } }] },
      会社名: { rich_text: [{ text: { content: input.company } }] },
      メール: { email: input.email },
      登録日時: { date: { start: new Date().toISOString() } },
      同意: { checkbox: true },
    },
  });
  if (!res.ok) throw new Error(`会員の登録に失敗（${res.status}）`);
  const data = (await res.json()) as { id: string };
  return data.id;
}
