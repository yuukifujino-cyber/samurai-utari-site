"use client";

import { useActionState, useState } from "react";
import { loginMember, registerMember, type MemberFormState } from "@/app/learning/actions";

const initial: MemberFormState = {};

/** 会員登録のフォーム。登録ずみの方は、メールアドレスだけで入れる。 */
export function LearningJoin({ trial }: { trial: boolean }) {
  const [mode, setMode] = useState<"register" | "login">("register");
  const [regState, regAction, regPending] = useActionState(registerMember, initial);
  const [loginState, loginAction, loginPending] = useActionState(loginMember, initial);

  return (
    <div className="join-card">
      {trial && (
        <p className="join-trial">
          確認用の表示です。このプレビューでは、登録の内容は保存されません。
        </p>
      )}
      {mode === "register" ? (
        <form action={regAction} noValidate>
          <label>
            <span>会社名</span>
            <input name="company" type="text" defaultValue={regState.values?.company} autoComplete="organization" maxLength={100} required />
          </label>
          <label>
            <span>お名前</span>
            <input name="name" type="text" defaultValue={regState.values?.name} autoComplete="name" maxLength={60} required />
          </label>
          <label>
            <span>メールアドレス</span>
            <input name="email" type="email" defaultValue={regState.values?.email} autoComplete="email" maxLength={200} required />
          </label>
          <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="join-trap" />
          <p className="join-privacy">
            ご登録の会社名、お名前、メールアドレスは、本講座の提供、続きの公開のお知らせ、弊社のサービスのご案内に使います。ご本人の同意なく、第三者に提供することはありません。お知らせの停止や登録の削除は、<span className="ph">info@samurai-utari.co.jp</span> までご連絡ください。
          </p>
          <label className="join-consent">
            <input name="consent" type="checkbox" required />
            <span>上の内容に同意します</span>
          </label>
          {regState.error && (
            <p className="join-error" role="alert">
              {regState.error}
            </p>
          )}
          <button type="submit" className="btn" disabled={regPending}>
            {regPending ? "登録しています" : "無料で会員登録する"}
          </button>
          <p className="join-switch">
            登録ずみの方は
            <button type="button" onClick={() => setMode("login")}>
              こちらから入れます
            </button>
          </p>
        </form>
      ) : (
        <form action={loginAction} noValidate>
          <label>
            <span>登録したメールアドレス</span>
            <input name="email" type="email" defaultValue={loginState.values?.email} autoComplete="email" maxLength={200} required />
          </label>
          <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="join-trap" />
          {loginState.error && (
            <p className="join-error" role="alert">
              {loginState.error}
            </p>
          )}
          <button type="submit" className="btn" disabled={loginPending}>
            {loginPending ? "確かめています" : "動画を見る"}
          </button>
          <p className="join-switch">
            はじめての方は
            <button type="button" onClick={() => setMode("register")}>
              会員登録へ
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
