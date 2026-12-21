"use client";

import { useState } from "react";
import Link from "next/link";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 focus-visible:outline";

const fieldClass =
  `w-full border border-black/15 bg-background px-4 py-3 text-base text-foreground
   placeholder:text-foreground/30 transition-colors hover:border-black/25
   focus:border-accent focus:outline-none ${focusRing}`;

type Status = "idle" | "submitting" | "success" | "error";

function Field({
  label,
  name,
  type = "text",
  required = false,
  hint,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm tracking-wider text-foreground/80">
        {label}
        {required ? (
          <span className="ml-2 text-xs tracking-widest text-accent">必須</span>
        ) : (
          <span className="ml-2 text-xs tracking-widest text-foreground/40">任意</span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={fieldClass}
      />
      {hint && <p className="text-xs leading-relaxed text-foreground/50">{hint}</p>}
    </div>
  );
}

export default function JoinForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    try {
      const data = new FormData(form);
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-accent/40 bg-surface/30 px-8 py-16 text-center">
        <p className="font-serif text-2xl leading-snug text-foreground">
          お申し込みを受け付けました
        </p>
        <p className="mt-6 text-base leading-[1.9] text-foreground/70">
          ご記入いただいた内容を事務局で確認のうえ、改めてご連絡いたします。
          <br />
          このたびはありがとうございました。
        </p>
        <Link
          href="/"
          className={`mt-10 inline-flex items-center gap-2 text-sm tracking-[0.2em] text-accent transition-colors hover:text-accent/70 ${focusRing}`}
        >
          <span aria-hidden="true">←</span>
          トップへ戻る
        </Link>
      </div>
    );
  }

  return (
    <form
      name="join"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="flex flex-col gap-8"
    >
      <input type="hidden" name="form-name" value="join" />
      {/* スパム対策: 利用者には表示されません */}
      <p className="hidden">
        <label>
          この欄は入力しないでください
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="お名前" name="name" required autoComplete="name" placeholder="横国 太郎" />
        <Field label="ふりがな" name="kana" placeholder="よこくに たろう" />
        <Field
          label="メールアドレス"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="taro@example.com"
        />
        <Field label="電話番号" name="tel" type="tel" autoComplete="tel" placeholder="090-1234-5678" />
        <Field label="卒業年度" name="graduationYear" required placeholder="1987年卒" />
        <Field label="学部" name="faculty" required placeholder="工学部 電気工学科" />
        <Field label="企業名・事務所名" name="company" placeholder="株式会社〇〇" />
        <Field label="役職" name="position" placeholder="代表取締役" />
      </div>

      <Field
        label="紹介者"
        name="referrer"
        hint="和田町会の会員からご紹介を受けた場合は、その方のお名前をご記入ください。"
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm tracking-wider text-foreground/80">
          ご質問・ご要望
          <span className="ml-2 text-xs tracking-widest text-foreground/40">任意</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={fieldClass}
          placeholder="入会のきっかけや、事務局へのご質問などがあればご記入ください。"
        />
      </div>

      <div className="border-t border-black/10 pt-8">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80">
          <input
            type="checkbox"
            name="privacyConsent"
            value="同意する"
            required
            className={`mt-1 h-4 w-4 shrink-0 accent-[var(--accent)] ${focusRing}`}
          />
          <span>
            <Link
              href="/privacy"
              className="text-accent underline underline-offset-4 transition-colors hover:text-accent/70"
            >
              プライバシーポリシー
            </Link>
            に同意のうえ送信します
            <span className="ml-2 text-xs tracking-widest text-accent">必須</span>
          </span>
        </label>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="border border-red-300 bg-red-50 px-5 py-4 text-sm leading-relaxed text-red-700"
        >
          送信に失敗しました。時間をおいて再度お試しいただくか、事務局までご連絡ください。
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`inline-flex items-center justify-center gap-3 bg-accent px-12 py-4 text-sm tracking-[0.2em] text-background transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
        >
          {status === "submitting" ? "送信中…" : "この内容で送信する"}
          {status !== "submitting" && <span aria-hidden="true">→</span>}
        </button>
      </div>
    </form>
  );
}
