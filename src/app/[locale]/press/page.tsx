import type { Metadata } from "next";
import {
  type PressEntry,
  pressFirstPublished,
  pressItems,
  pressLanguages,
  pressLocale,
  pressOutlets,
} from "@/data/press";
import { site } from "@/data/site";
import {
  isolateLtr,
  type Locale,
  localeMeta,
  locales,
  toLocale,
} from "@/i18n/config";
import { format, getDictionary } from "@/i18n";
import { Notice, SectionHeading, Stat } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { formatDate, languageName } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, pressSchema } from "@/lib/schema";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = getDictionary(locale);

  return buildMetadata({
    locale,
    path: "/press",
    title: t.seo.press.title,
    description: t.seo.press.description,
    keywords: [
      "PS5PCEM press",
      "PS5PCEM news",
      "PS5PCEM review",
      "PS5 emulator news",
    ],
  });
}

/** Text direction of a publication's language, for headlines and quotes. */
function dirOfTag(tag: string): "ltr" | "rtl" {
  const code = pressLocale({ language: tag });
  if (code) {
    return localeMeta[code].dir;
  }
  return /^(ar|fa|he|ur)\b/i.test(tag) ? "rtl" : "ltr";
}

export default async function PressPage({ params }: PageProps) {
  const locale = toLocale((await params).locale);
  const t = getDictionary(locale);
  const p = t.press;

  // Coverage in the reader's own language leads; everything else follows,
  // grouped by the language it was written in.
  const own = pressItems.filter((item) => pressLocale(item) === locale);
  const groups = pressLanguages()
    .map((tag) => ({
      tag,
      items: pressItems.filter(
        (item) => item.language === tag && pressLocale(item) !== locale,
      ),
    }))
    .filter((group) => group.items.length > 0);

  const [leadBefore, leadAfter] = p.issueBody.split("{link}");

  return (
    <div className="container-page py-16">
      <JsonLd
        data={[
          pressSchema(locale),
          breadcrumbSchema(locale, [
            { name: t.nav.home, path: "/" },
            { name: t.nav.press, path: "/press" },
          ]),
        ]}
      />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-400">
          {p.eyebrow}
        </p>
        <h1 className="mt-2 text-balance text-4xl font-semibold tracking-tight text-ink-100 sm:text-5xl">
          {p.heading}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-300">{p.lead}</p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat value={String(pressItems.length)} label={p.statPublications} />
        <Stat value={String(pressOutlets.length)} label={p.statOutlets} />
        <Stat value={String(pressLanguages().length)} label={p.statLanguages} />
        <Stat value={formatDate(pressFirstPublished, locale)} label={p.statFirst} />
      </div>

      <section className="mt-20">
        <SectionHeading title={p.ownHeading} description={p.ownLead} />
        {own.length > 0 ? (
          <ul className="mt-8 grid gap-4 lg:grid-cols-2">
            {own.map((item) => (
              <li key={item.key}>
                <PressCard item={item} locale={locale} level={3} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 max-w-3xl">
            <Notice tone="info" title={p.ownEmptyTitle}>
              {p.ownEmptyBody}
            </Notice>
          </div>
        )}
      </section>

      {groups.length > 0 ? (
        <section className="mt-20">
          <SectionHeading
            title={p.otherHeading}
            description={p.otherLead}
          />
          {groups.map((group) => {
            const ownName = languageName(group.tag);
            const readerName = languageName(group.tag, locale);
            return (
              <div key={group.tag} className="mt-10">
                <h3 className="flex flex-wrap items-baseline gap-x-2 text-xl font-semibold text-ink-100">
                  <span lang={group.tag} dir={dirOfTag(group.tag)}>
                    {ownName}
                  </span>
                  {readerName.toLowerCase() !== ownName.toLowerCase() ? (
                    <span className="text-base font-normal text-ink-400">
                      {readerName}
                    </span>
                  ) : null}
                  <span className="rounded-full border border-ink-600 px-2 py-0.5 text-xs font-medium text-ink-300">
                    {group.items.length}
                  </span>
                </h3>
                <ul className="mt-5 grid gap-4 lg:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item.key}>
                      <PressCard item={item} locale={locale} level={4} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      ) : null}

      <section className="mt-16 max-w-3xl">
        <Notice tone="info" title={p.issueTitle}>
          {leadBefore}
          <a
            href={site.links.issues}
            className="underline underline-offset-2 hover:text-accent-400"
            rel="noreferrer noopener"
            target="_blank"
          >
            {p.issueLink}
          </a>
          {leadAfter}
        </Notice>
      </section>
    </div>
  );
}

function PressCard({
  item,
  locale,
  level,
}: {
  item: PressEntry;
  locale: Locale;
  /** h3 under a section heading, h4 under a language group. */
  level: 3 | 4;
}) {
  const t = getDictionary(locale);
  const Heading = level === 3 ? "h3" : "h4";
  const p = t.press;
  const dir = dirOfTag(item.language);
  const [alsoBefore, alsoAfter] = p.alsoOn.split("{outlet}");

  return (
    <article className="surface flex h-full flex-col p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-400">
        <span className="rounded-full border border-ink-600 px-2.5 py-1 font-medium text-ink-200">
          {p.kinds[item.kind]}
        </span>
        {item.version ? (
          <span className="rounded-full border border-accent-500/40 px-2.5 py-1 font-medium text-accent-400">
            {format(t.common.release, { version: isolateLtr(locale, item.version) })}
          </span>
        ) : null}
        <time dateTime={item.publishedAt}>{formatDate(item.publishedAt, locale)}</time>
        {item.updatedAt ? (
          <span>
            · {format(p.updated, { date: formatDate(item.updatedAt, locale) })}
          </span>
        ) : null}
      </div>

      <Heading className="mt-4 text-lg font-semibold leading-snug text-ink-100">
        <a
          href={item.url}
          lang={item.language}
          dir={dir}
          className="hover:text-accent-400"
          rel="noreferrer noopener"
          target="_blank"
        >
          {item.headline}
        </a>
      </Heading>
      <p className="mt-1.5 text-sm text-ink-400">
        {item.outlet} · {format(p.byline, { author: item.author })}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-ink-300">
        {format(p.items[item.key], {
          version: isolateLtr(locale, item.version ?? ""),
        })}
      </p>

      {item.quote ? (
        <blockquote
          cite={item.url}
          lang={item.language}
          dir={dir}
          className="mt-4 border-s-2 border-accent-500/50 ps-4 text-sm italic leading-relaxed text-ink-200"
        >
          {item.quote}
        </blockquote>
      ) : null}

      {item.syndicated ? (
        <p className="mt-auto pt-4 text-xs text-ink-400">
          {alsoBefore}
          <a
            href={item.syndicated.url}
            className="text-accent-400 underline underline-offset-2"
            rel="noreferrer noopener"
            target="_blank"
          >
            {item.syndicated.outlet}
          </a>
          {alsoAfter}
        </p>
      ) : null}
    </article>
  );
}
