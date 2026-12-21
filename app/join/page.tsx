import Link from "next/link";
import Header from "@/components/Header";
import JoinForm from "@/components/JoinForm";
import { getJoinSettings, getFooterSettings } from "@/lib/settings";

export const metadata = {
  title: "入会案内のご請求 | 和田町会",
  description:
    "和田町会（横浜国立大学経営者会）の入会案内をご請求いただくフォームです。基本情報をご記入のうえ送信ください。",
};

export default async function JoinPage() {
  const joinSettings = await getJoinSettings();
  const footerSettings = await getFooterSettings();

  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-6 py-16 lg:px-8 lg:py-24">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-foreground/50 transition-colors hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            トップへ戻る
          </Link>

          <p className="mb-4 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
            JOIN US
          </p>
          <h1 className="font-serif text-3xl font-medium leading-snug text-foreground sm:text-4xl">
            入会案内のご請求
          </h1>
          <p className="mt-8 text-base leading-[1.9] text-foreground/80">
            {joinSettings.description}
          </p>
          <p className="mt-4 text-sm leading-[1.9] text-foreground/60">
            以下の項目をご記入のうえ送信ください。事務局で確認のうえ、ご記入のメールアドレス宛にご連絡いたします。
          </p>

          <div className="mt-12 border-t border-black/10 pt-12">
            <JoinForm />
          </div>
        </div>
      </main>

      <footer className="border-t border-black/10">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-2 px-6 py-8 text-xs tracking-widest text-foreground/50 md:flex-row md:justify-between lg:px-8">
          <p className="font-serif text-sm tracking-[0.2em] text-foreground/70">
            横浜国立大学経営者会 <span className="text-accent">和田町会</span>
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-accent">
              プライバシーポリシー
            </Link>
            <p>{footerSettings.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
