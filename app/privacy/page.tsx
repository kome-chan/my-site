import Link from "next/link";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import { getPrivacySettings, getFooterSettings } from "@/lib/settings";

export const metadata = {
  title: "プライバシーポリシー | 和田町会",
  description:
    "和田町会（横浜国立大学経営者会）における個人情報の取扱いについて定めたプライバシーポリシーです。",
};

export default async function PrivacyPage() {
  const privacy = await getPrivacySettings();
  const footerSettings = await getFooterSettings();

  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        <article className="mx-auto w-full max-w-3xl px-6 py-16 lg:px-8 lg:py-24">
          {/* 戻るリンク */}
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-foreground/50 transition-colors hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            トップへ戻る
          </Link>

          <p className="mb-4 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
            PRIVACY POLICY
          </p>
          <h1 className="font-serif text-3xl font-medium leading-snug text-foreground sm:text-4xl">
            {privacy.title}
          </h1>

          {privacy.intro && (
            <p className="mt-8 whitespace-pre-line text-base leading-[1.9] text-foreground/80">
              {privacy.intro}
            </p>
          )}

          {privacy.body && (
            <div className="prose-custom mt-10 border-t border-black/10 pt-10">
              <ReactMarkdown>{privacy.body}</ReactMarkdown>
            </div>
          )}

          {privacy.updatedAt && (
            <p className="mt-12 text-sm tracking-wider text-foreground/50">
              制定日：{privacy.updatedAt}
            </p>
          )}
        </article>
      </main>

      <footer className="border-t border-black/10">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-2 px-6 py-8 text-xs tracking-widest text-foreground/50 md:flex-row md:justify-between lg:px-8">
          <p className="font-serif text-sm tracking-[0.2em] text-foreground/70">
            横浜国立大学経営者会 <span className="text-accent">和田町会</span>
          </p>
          <p>{footerSettings.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
