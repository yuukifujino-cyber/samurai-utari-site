"use server";

import { cookies } from "next/headers";
import {
  MEMBER_COOKIE,
  MEMBER_COOKIE_MAX_AGE,
  createMember,
  findMemberByEmail,
  memberCookieValue,
  memberStoreReady,
  memberTrialMode,
} from "@/lib/members";

/** error は画面に出す文。values は、やり直しの時に入力を残すためのもの。 */
export type MemberFormState = { error?: string; values?: { company?: string; name?: string; email?: string } };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CLOSED = "ただいま登録を受け付けられません。お手数ですが、info@samurai-utari.co.jp までご連絡ください。";
const FAILED = "うまく登録できませんでした。少し時間をおいて、もう一度お試しください。";

function text(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

async function remember(id: string) {
  const store = await cookies();
  store.set(MEMBER_COOKIE, memberCookieValue(id), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MEMBER_COOKIE_MAX_AGE,
  });
}

/** 新しく会員登録する。同じメールアドレスの登録があれば、その会員として入る。 */
export async function registerMember(_prev: MemberFormState, formData: FormData): Promise<MemberFormState> {
  // 人には見えない欄。埋まっていたら機械の送信とみなして、何もせずに終える。
  if (text(formData, "website")) return {};
  const company = text(formData, "company");
  const name = text(formData, "name");
  const email = text(formData, "email").toLowerCase();

  const values = { company, name, email };

  if (!company || !name || !email) return { error: "会社名、お名前、メールアドレスをご記入ください。", values };
  if (company.length > 100 || name.length > 60 || email.length > 200) return { error: "文字数が多すぎます。短くしてお試しください。", values };
  if (!EMAIL.test(email)) return { error: "メールアドレスの形をお確かめください。", values };
  if (formData.get("consent") !== "on") return { error: "個人情報の取り扱いへの同意にチェックをお願いします。", values };
  if (!memberStoreReady && !memberTrialMode) return { error: CLOSED, values };

  try {
    const id = (await findMemberByEmail(email)) ?? (await createMember({ company, name, email }));
    await remember(id);
  } catch (e) {
    console.error(e);
    return { error: FAILED, values };
  }
  return {};
}

/** 登録ずみの方が、メールアドレスで入る。 */
export async function loginMember(_prev: MemberFormState, formData: FormData): Promise<MemberFormState> {
  if (text(formData, "website")) return {};
  const email = text(formData, "email").toLowerCase();
  if (!EMAIL.test(email)) return { error: "メールアドレスの形をお確かめください。", values: { email } };
  if (!memberStoreReady && !memberTrialMode) return { error: CLOSED };

  try {
    const id = memberTrialMode ? "trial" : await findMemberByEmail(email);
    if (!id) return { error: "このメールアドレスの登録が見つかりません。はじめての方は、会員登録をお願いします。", values: { email } };
    await remember(id);
  } catch (e) {
    console.error(e);
    return { error: FAILED };
  }
  return {};
}

export async function logoutMember(): Promise<void> {
  const store = await cookies();
  store.delete(MEMBER_COOKIE);
}
