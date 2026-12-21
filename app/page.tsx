import Link from "next/link";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import NewsSection from "@/components/NewsSection";
import { getNews } from "@/lib/news";
import { getSchedule } from "@/lib/schedule";
import { getSlides } from "@/lib/slider";
import {
  getHomeSettings,
  getAboutSettings,
  getJoinSettings,
  getSnsSettings,
  getFooterSettings,
  getChairmanSettings,
  getHistorySettings,
  getVisionSettings,
  getActivitiesSettings,
} from "@/lib/settings";
import { getMembers } from "@/lib/members";
import { FacebookIcon, XIcon, InstagramIcon, LinkedInIcon } from "@/components/SnsIcons";

export const revalidate = 60;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 focus-visible:outline";

export default async function Home() {
  // 日付の新しい順にソート(YYYY.MM.DD 形式は文字列比較で降順ソート可能)
  const news = (await getNews()).sort((a, b) => b.date.localeCompare(a.date));
  const schedule = await getSchedule();
  const slides = await getSlides();
  const homeSettings = await getHomeSettings();
  const aboutSettings = await getAboutSettings();
  const joinSettings = await getJoinSettings();
  const snsSettings = await getSnsSettings();
  const footerSettings = await getFooterSettings();
  const chairmanSettings = await getChairmanSettings();
  const historySettings = await getHistorySettings();
  const visionSettings = await getVisionSettings();
  const activitiesSettings = await getActivitiesSettings();
  const members = await getMembers();

  // 会長メッセージを段落に分割し、冒頭の1段落をリード文として扱う
  const chairmanParagraphs = chairmanSettings.message
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);
  const [chairmanLead, ...chairmanBody] = chairmanParagraphs;

  return (
    <>
      {/* スキップリンク: 通常は非表示、Tab キーで表示 */}
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:bg-background focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
      >
        メインコンテンツへスキップ
      </a>

      <div className="flex flex-col flex-1">
        <Header />

        <main id="main-content" className="flex flex-1 flex-col">
          {/* HERO — Client Component (スライダー) */}
          <HeroSlider
            slides={slides}
            catchphrase={homeSettings.catchphrase}
            since={homeSettings.since}
            subtext={homeSettings.subtext}
          />

          {/* ABOUT */}
          <section id="about" aria-labelledby="about-heading">
            <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
              <div className="mb-16 flex flex-col gap-4 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mb-4 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
                    ABOUT
                  </p>
                  <h2 id="about-heading" className="font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                    和田町会について
                  </h2>
                </div>
                <p className="max-w-lg text-base leading-[1.9] text-foreground/70">
                  横浜国立大学経営者会「和田町会」は、母校で学んだ志を胸に、経営の実践と研鑽を続ける同窓のための集いです。
                </p>
              </div>

              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <article className="flex flex-col gap-6 border-t border-black/10 pt-10">
                  <div className="flex items-baseline justify-between" aria-hidden="true">
                    <span className="font-serif text-xs tracking-[0.3em] text-accent">01</span>
                    <span className="text-xs tracking-[0.3em] text-foreground/40">Overview</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium leading-snug text-foreground">
                    会の概要
                  </h3>
                  <p className="text-base leading-[1.9] text-foreground/80">
                    {aboutSettings.description}
                  </p>
                  <dl className="mt-2 space-y-3 text-sm tracking-wider text-foreground/70">
                    <div className="flex gap-6">
                      <dt className="w-24 shrink-0 text-accent/80">設立</dt>
                      <dd>{aboutSettings.establishedYear}</dd>
                    </div>
                    <div className="flex gap-6">
                      <dt className="w-24 shrink-0 text-accent/80">会員数</dt>
                      <dd>{aboutSettings.memberCount}</dd>
                    </div>
                    <div className="flex gap-6">
                      <dt className="w-24 shrink-0 text-accent/80">所在地</dt>
                      <dd>{aboutSettings.location}</dd>
                    </div>
                  </dl>
                  {/* 設立経緯は会の概要の一部として表示 */}
                  {historySettings.items.length > 0 && (
                    <div className="mt-4 border-t border-black/5 pt-6">
                      <p className="mb-4 text-xs tracking-[0.2em] text-accent/80">設立経緯</p>
                      <ul className="space-y-3 text-sm leading-relaxed tracking-wider text-foreground/70">
                        {historySettings.items.map((item) => (
                          <li key={item.year} className="flex gap-6">
                            <span className="w-24 shrink-0 text-accent/80">{item.year}</span>
                            <span>{item.event}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>

                <article className="flex flex-col gap-6 border-t border-black/10 pt-10">
                  <div className="flex items-baseline justify-between" aria-hidden="true">
                    <span className="font-serif text-xs tracking-[0.3em] text-accent">02</span>
                    <span className="text-xs tracking-[0.3em] text-foreground/40">Direction</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium leading-snug text-foreground">
                    私たちの方向性
                  </h3>
                  <dl className="mt-2 flex flex-col gap-5">
                    {visionSettings.items.map((item) => (
                      <div key={item.label} className="border-l-2 border-accent/30 pl-5">
                        <dt className="text-xs tracking-[0.2em] text-accent/80">{item.label}</dt>
                        <dd className="mt-1.5 font-serif text-base leading-relaxed text-foreground sm:text-lg">
                          {item.phrase}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>

              </div>

              {/* 会長メッセージ: 長文でも読みやすいよう全幅で表示 */}
              <article className="mt-12 flex flex-col gap-8 border-t border-black/10 pt-10 lg:mt-16">
                <div className="flex items-baseline justify-between" aria-hidden="true">
                  <span className="font-serif text-xs tracking-[0.3em] text-accent">03</span>
                  <span className="text-xs tracking-[0.3em] text-foreground/40">Message</span>
                </div>
                <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-12">
                  {/* 見出し・リード文・本文: 1段組み。行長を抑えて読みやすさを保つ */}
                  <div className="flex max-w-3xl flex-col gap-6">
                    <h3 className="font-serif text-2xl font-medium leading-snug text-foreground">
                      会長メッセージ
                    </h3>
                    {chairmanLead && (
                      <p className="whitespace-pre-line font-serif text-xl leading-relaxed text-foreground sm:text-2xl">
                        {chairmanLead}
                      </p>
                    )}
                    {chairmanBody.map((paragraph, index) => (
                      <p
                        key={index}
                        className="whitespace-pre-line text-base leading-[1.9] text-foreground/80"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {/* 署名と写真 */}
                  <div className="flex flex-row items-center gap-5 md:sticky md:top-28 md:w-56 md:flex-col md:items-start md:gap-4">
                    {chairmanSettings.photo && (
                      <img
                        src={chairmanSettings.photo}
                        alt={`${chairmanSettings.name} 写真`}
                        className="aspect-square w-24 shrink-0 rounded-full object-cover md:w-36"
                      />
                    )}
                    <div className="md:w-full md:border-t md:border-black/10 md:pt-4">
                      <p className="font-serif text-base text-foreground">{chairmanSettings.name}</p>
                      <p className="mt-1 text-xs leading-relaxed tracking-widest text-foreground/60">
                        {chairmanSettings.title}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* ACTIVITIES */}
          <section id="activities" aria-labelledby="activities-heading">
            <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
              <div className="mb-16 flex flex-col gap-4 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mb-4 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
                    ACTIVITIES
                  </p>
                  <h2 id="activities-heading" className="font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                    活動内容
                  </h2>
                </div>
                <p className="max-w-lg text-base leading-[1.9] text-foreground/70">
                  三つの柱を軸に、会員一人ひとりが経営者としての視座と人間性を高めるための機会を提供しています。
                </p>
              </div>
              <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
                {activitiesSettings.items.map((item, index) => (
                  <li key={item.title}>
                    <div className="group relative flex h-full flex-col gap-6 border border-black/10 bg-surface/40 p-8 lg:p-10">
                      <div className="flex items-baseline justify-between" aria-hidden="true">
                        <span className="font-serif text-xs tracking-[0.3em] text-accent">
                          0{index + 1}
                        </span>
                        <span className="text-xs tracking-[0.3em] text-foreground/40">
                          {item.subtitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-3xl font-medium text-foreground lg:text-4xl">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-loose text-foreground/70">
                        {item.description}
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-4 inline-block h-px w-12 bg-accent/60"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* NEWS — Googleスプレッドシートから取得 */}
          <section id="news" aria-labelledby="news-heading">
            <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
              <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mb-4 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
                    NEWS
                  </p>
                  <h2 id="news-heading" className="font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                    最新のお知らせ
                  </h2>
                </div>
              </div>
              <NewsSection news={news} />
            </div>
          </section>

          {/* SCHEDULE */}
          <section id="schedule" aria-labelledby="schedule-heading">
            <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
              <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mb-4 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
                    SCHEDULE
                  </p>
                  <h2 id="schedule-heading" className="font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                    今後の予定
                  </h2>
                </div>
                <p className="max-w-lg text-base leading-[1.9] text-foreground/70">
                  直近の例会・講演会・懇親会の日程をご案内します。詳細は会員向けメールにてご連絡いたします。
                </p>
              </div>
              {schedule.length === 0 && (
                <p className="border-y border-black/10 py-12 text-center text-sm tracking-wider text-foreground/50">
                  現在、公開中の予定はありません。決まり次第こちらでご案内します。
                </p>
              )}
              <ul className="divide-y divide-black/10 border-y border-black/10 empty:hidden">
                {schedule.map((item) => {
                  const inner = (
                    <>
                      <time className="text-sm tracking-widest text-foreground/60">
                        {item.date}
                      </time>
                      <div className="flex flex-col gap-1">
                        <p className={`font-serif text-base leading-relaxed text-foreground sm:text-lg ${item.link || item.slug ? "underline-offset-4 decoration-accent/60 group-hover:underline" : ""}`}>
                          {item.title}
                        </p>
                        <p className="text-sm leading-loose text-foreground/60">{item.note}</p>
                      </div>
                    </>
                  );
                  const rowClass = "group grid gap-3 py-8 md:grid-cols-[140px_1fr] md:items-start md:gap-8";
                  return (
                    <li key={item.slug || item.title}>
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${rowClass} transition-colors hover:text-accent ${focusRing}`}
                        >
                          {inner}
                        </a>
                      ) : item.slug ? (
                        <Link
                          href={`/schedule/${item.slug}`}
                          className={`${rowClass} transition-colors hover:text-accent ${focusRing}`}
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div className={rowClass}>{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* MEMBERS */}
          <section id="members" aria-labelledby="members-heading">
            <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
              <div className="mb-16 flex flex-col gap-4 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mb-4 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
                    MEMBERS
                  </p>
                  <h2 id="members-heading" className="font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                    役員・会員紹介
                  </h2>
                </div>
                <p className="max-w-lg text-base leading-[1.9] text-foreground/70">
                  各界で活躍する会員が、母校への思いと経営への志を共有しています。
                </p>
              </div>
              {(() => {
                const membersWithPhoto = members.filter((m) => m.photo && m.photo.trim() !== "");
                const membersWithoutPhoto = members.filter((m) => !m.photo || m.photo.trim() === "");
                return (
                  <>
                    {/* 上段: 写真ありメンバー */}
                    {membersWithPhoto.length > 0 && (
                      <ul className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-4">
                        {membersWithPhoto.map((member) => {
                          const sns = [
                            { href: member.facebook, Icon: FacebookIcon, label: `${member.name}のFacebook（外部リンク）` },
                            { href: member.twitter, Icon: XIcon, label: `${member.name}のX / Twitter（外部リンク）` },
                            { href: member.instagram, Icon: InstagramIcon, label: `${member.name}のInstagram（外部リンク）` },
                            { href: member.linkedin, Icon: LinkedInIcon, label: `${member.name}のLinkedIn（外部リンク）` },
                          ].filter((s) => s.href && s.href.trim() !== "");
                          return (
                            <li key={member.slug} className="flex">
                              <div className="flex h-full w-full flex-col border border-black/10 bg-white transition hover:shadow-md">
                                <div className="aspect-square w-full overflow-hidden">
                                  <img
                                    src={member.photo}
                                    alt={`${member.name} 写真`}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <div className="flex flex-col gap-1 p-4">
                                  {member.role && (
                                    <p className="text-xs tracking-widest text-[#B8860B]">
                                      {member.role}
                                    </p>
                                  )}
                                  <p className="font-serif text-base font-medium text-foreground">
                                    {member.name}
                                  </p>
                                  {member.company && (
                                    <p className="mt-1 text-xs text-foreground/60">
                                      {member.companyUrl ? (
                                        <a
                                          href={member.companyUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          aria-label={`${member.company}（外部リンク）`}
                                          className={`transition-colors hover:text-accent ${focusRing}`}
                                        >
                                          {member.company}
                                          <span aria-hidden="true" className="ml-1 text-accent/60">↗</span>
                                        </a>
                                      ) : (
                                        member.company
                                      )}
                                    </p>
                                  )}
                                  {member.graduationYear && (
                                    <p className="text-xs text-foreground/40">{member.graduationYear}</p>
                                  )}
                                  {sns.length > 0 && (
                                    <ul className="mt-2 flex flex-wrap gap-2">
                                      {sns.map(({ href, Icon, label }) => (
                                        <li key={label}>
                                          <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            className={`text-foreground/30 transition-colors hover:text-accent ${focusRing}`}
                                          >
                                            <Icon size={16} />
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {/* 下段: 写真なしメンバー */}
                    {membersWithoutPhoto.length > 0 && (
                      <ul className={`grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 md:grid-cols-6 ${membersWithPhoto.length > 0 ? "mt-12" : ""}`}>
                        {membersWithoutPhoto.map((member) => {
                          const sns = [
                            { href: member.facebook, Icon: FacebookIcon, label: `${member.name}のFacebook（外部リンク）` },
                            { href: member.twitter, Icon: XIcon, label: `${member.name}のX / Twitter（外部リンク）` },
                            { href: member.instagram, Icon: InstagramIcon, label: `${member.name}のInstagram（外部リンク）` },
                            { href: member.linkedin, Icon: LinkedInIcon, label: `${member.name}のLinkedIn（外部リンク）` },
                          ].filter((s) => s.href && s.href.trim() !== "");
                          return (
                            <li key={member.slug} className="flex">
                              <div className="flex h-full w-full flex-col border border-black/10 bg-white p-3 transition hover:shadow-md">
                                {member.role && (
                                  <p className="text-xs tracking-widest text-[#B8860B]">
                                    {member.role}
                                  </p>
                                )}
                                <p className="mt-0.5 font-serif text-sm font-medium text-foreground">
                                  {member.name}
                                </p>
                                {member.company && (
                                  <p className="mt-1 text-xs text-foreground/60">
                                    {member.companyUrl ? (
                                      <a
                                        href={member.companyUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${member.company}（外部リンク）`}
                                        className={`transition-colors hover:text-accent ${focusRing}`}
                                      >
                                        {member.company}
                                        <span aria-hidden="true" className="ml-1 text-accent/60">↗</span>
                                      </a>
                                    ) : (
                                      member.company
                                    )}
                                  </p>
                                )}
                                {member.graduationYear && (
                                  <p className="mt-0.5 text-xs text-foreground/40">{member.graduationYear}</p>
                                )}
                                {sns.length > 0 && (
                                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                                    {sns.map(({ href, Icon, label }) => (
                                      <li key={label}>
                                        <a
                                          href={href}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          aria-label={label}
                                          className={`text-foreground/30 transition-colors hover:text-accent ${focusRing}`}
                                        >
                                          <Icon size={14} />
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                );
              })()}
            </div>
          </section>

          {/* JOIN */}
          <section id="join" aria-labelledby="join-heading">
            <div className="mx-auto w-full max-w-4xl px-6 py-24 text-center lg:py-32">
              <p className="mb-6 text-xs tracking-[0.4em] text-accent" aria-hidden="true">
                JOIN US
              </p>
              <h2 id="join-heading" className="font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                共に学び、共に高め合う。
              </h2>
              <p className="mx-auto mt-8 max-w-xl text-sm leading-loose text-foreground/70 sm:text-base">
                {joinSettings.description}
              </p>
              <a
                href={joinSettings.formUrl}
                className={`mt-12 inline-flex items-center justify-center gap-3 bg-accent px-12 py-4 text-sm tracking-[0.2em] text-background transition-colors hover:bg-accent/90 ${focusRing}`}
              >
                入会案内を請求する
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>

          {/* SNS */}
          <section id="sns" aria-labelledby="sns-heading" className="bg-surface/30">
            <div className="mx-auto w-full max-w-4xl px-6 py-24 text-center lg:py-32">
              <p className="mb-6 text-xs tracking-[0.4em] text-accent" aria-hidden="true">SNS</p>
              <h2 id="sns-heading" className="font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl">
                公式SNS
              </h2>
              <p className="mx-auto mt-8 max-w-xl text-sm leading-loose text-foreground/70">
                最新の活動情報や講演会のお知らせを発信しています。
              </p>
              <div className="mt-12 flex items-center justify-center gap-8">
                <a
                  href={snsSettings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook公式ページ（外部リンク）"
                  className={`text-foreground/50 transition-colors hover:text-accent ${focusRing}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.883v2.271h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                  </svg>
                </a>
                <a
                  href={snsSettings.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter公式アカウント（外部リンク）"
                  className={`text-foreground/50 transition-colors hover:text-accent ${focusRing}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-black/10">
          {/* ① リンク集 */}
          <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-12">
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
              {/* 縦2列リンク */}
              <nav aria-label="フッターナビゲーション">
                <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm tracking-wider text-foreground/60">
                  {[
                    { label: "和田町会について", href: "#about" },
                    { label: "今後の予定", href: "#schedule" },
                    { label: "活動内容", href: "#activities" },
                    { label: "入会案内", href: "#join" },
                    { label: "会員紹介", href: "#members" },
                    { label: "公式SNS", href: "#sns" },
                    { label: "最新のお知らせ", href: "#news" },
                  ].map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className={`whitespace-nowrap transition-colors hover:text-accent ${focusRing}`}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              {/* ロゴマーク */}
              <div className="shrink-0">
                <img
                  src="/和田町会ロゴ＿マークのみ.png"
                  alt="和田町会 ロゴマーク"
                  className="h-20 w-auto"
                />
              </div>
            </div>
          </div>

          {/* ② 下部: 基本情報 */}
          <div className="border-t border-black/10">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-2 px-6 py-6 text-xs tracking-widest text-foreground/50 md:flex-row md:justify-between lg:px-12">
              <p className="font-serif text-sm tracking-[0.2em] text-foreground/70 text-center md:text-left">
                横浜国立大学経営者会 <span className="text-accent">和田町会</span>
              </p>
              <div className="flex flex-col items-center gap-2 md:flex-row md:gap-6">
                <Link
                  href="/privacy"
                  className={`transition-colors hover:text-accent ${focusRing}`}
                >
                  プライバシーポリシー
                </Link>
                <p className="text-center md:text-right">{footerSettings.copyright}</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
