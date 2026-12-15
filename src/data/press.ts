/**
 * Publications that mention PS5PCEM by name, each checked against the original
 * page. Only what is the same in every language lives here: the headline stays
 * in the language it was published in, and the one-line summaries are in the
 * dictionaries (press.items.<key>).
 *
 * A publication is listed under its own language on that language's page, so
 * French coverage leads /fr/press and English coverage leads /press.
 */

import { type Locale, locales, localeMeta } from "@/i18n/config";

export type PressKind = "news" | "article" | "guide" | "forum";

export type PressItem = {
  /** Names the summary in press.items.<key>. */
  key: string;
  outlet: string;
  outletUrl: string;
  url: string;
  /** The headline exactly as published, in the publication's language. */
  headline: string;
  /** BCP 47 tag of the language the piece is written in. */
  language: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  kind: PressKind;
  /** The release the piece covers, for release news. */
  version?: string;
  /** A short verbatim excerpt, in the publication's language. */
  quote?: string;
  /** The same piece republished elsewhere. */
  syndicated?: { outlet: string; url: string };
};

/** Newest first. */
const entries = [
  {
    key: "emuFrance035",
    outlet: "Emu-France",
    outletUrl: "https://www.emu-france.com/",
    url: "https://www.emu-france.com/news/138057-consoles-de-salon-ps5pcem-v0-3-5/",
    headline: "[Consoles de salon] PS5PCEM v0.3.5",
    language: "fr",
    publishedAt: "2026-10-16",
    author: "Jets",
    kind: "news",
    version: "0.3.5",
    quote:
      "PS5PCEM est toujours en développement actif. L’émulation PS5 reste incomplète et la compatibilité varie fortement selon les jeux.",
  },
  {
    key: "emuFrance034",
    outlet: "Emu-France",
    outletUrl: "https://www.emu-france.com/",
    url: "https://www.emu-france.com/news/137750-consoles-de-salon-ps5pcem-v0-3-4/",
    headline: "[Consoles de salon] PS5PCEM v0.3.4",
    language: "fr",
    publishedAt: "2026-10-09",
    author: "Jets",
    kind: "news",
    version: "0.3.4",
  },
  {
    key: "gadgetReview",
    outlet: "Gadget Review",
    outletUrl: "https://www.gadgetreview.com/",
    url: "https://www.gadgetreview.com/ps5-emulation-reportedly-hits-96-progress-on-pc-up-from-80-overnight",
    headline: "PS5 Emulation Reportedly Hits 96% Progress on PC, Up From 80% Overnight",
    language: "en",
    publishedAt: "2026-10-08",
    author: "Al Landes",
    kind: "article",
    quote: "PS5PCEM (iStark on GitHub) offers a useful calibration point.",
    syndicated: {
      outlet: "Yahoo Tech",
      url: "https://tech.yahoo.com/gaming/articles/ps5-emulation-reportedly-hits-96-154825217.html",
    },
  },
  {
    key: "emuFrance033",
    outlet: "Emu-France",
    outletUrl: "https://www.emu-france.com/",
    url: "https://www.emu-france.com/news/137591-consoles-de-salon-ps5pcem-v0-3-3/",
    headline: "[Consoles de salon] PS5PCEM v0.3.3",
    language: "fr",
    publishedAt: "2026-10-05",
    author: "Jets",
    kind: "news",
    version: "0.3.3",
  },
  {
    key: "emuFrance032",
    outlet: "Emu-France",
    outletUrl: "https://www.emu-france.com/",
    url: "https://www.emu-france.com/news/137290-consoles-de-salon-ps5pcem-v0-3-2/",
    headline: "[Consoles de salon] PS5PCEM v0.3.2",
    language: "fr",
    publishedAt: "2026-09-25",
    author: "Jets",
    kind: "news",
    version: "0.3.2",
  },
  {
    key: "emuFrance031",
    outlet: "Emu-France",
    outletUrl: "https://www.emu-france.com/",
    url: "https://www.emu-france.com/news/137063-consoles-de-salon-ps5pcem-v0-3-1-beta-1/",
    headline: "[Consoles de salon] PS5PCEM v0.3.1 beta 1",
    language: "fr",
    publishedAt: "2026-09-16",
    author: "Jets",
    kind: "news",
    version: "0.3.1-beta.1",
  },
  {
    key: "emuFrance030",
    outlet: "Emu-France",
    outletUrl: "https://www.emu-france.com/",
    url: "https://www.emu-france.com/news/136723-consoles-de-salon-ps5pcem-v0-3-0-alpha-4/",
    headline: "[Consoles de salon] PS5PCEM v0.3.0 alpha 4",
    language: "fr",
    publishedAt: "2026-09-08",
    author: "Jets",
    kind: "news",
    version: "0.3.0-alpha.4",
  },
  {
    key: "heldGames",
    outlet: "Held Games",
    outletUrl: "https://heldgames.com/",
    url: "https://heldgames.com/guides/ps5-emulators-2026",
    headline: "Two New PS5 Emulators Are Real. Most of What You Will Find Searching Is Not.",
    language: "en",
    publishedAt: "2026-09-04",
    updatedAt: "2026-09-30",
    author: "Cole Stubblefield",
    kind: "guide",
    quote: "None of that makes it illegitimate. It makes it early.",
  },
  {
    key: "emuTalk",
    outlet: "EmuTalk",
    outletUrl: "https://www.emutalk.net/",
    url: "https://www.emutalk.net/threads/ps5pcem-v0-3-0-alpha-2-released.65146/",
    headline: "PS5PCEM v0.3.0-alpha.2 released!",
    language: "en",
    publishedAt: "2026-09-03",
    author: "spotanjo3",
    kind: "forum",
    version: "0.3.0-alpha.2",
  },
] as const satisfies readonly PressItem[];

export type PressKey = (typeof entries)[number]["key"];

/** A listed publication, whose key is known to have a summary. */
export type PressEntry = PressItem & { key: PressKey };

export const pressItems: readonly PressEntry[] = entries;

/** The site language a publication belongs to, if the site speaks it. */
export function pressLocale(item: Pick<PressItem, "language">): Locale | undefined {
  const base = item.language.toLowerCase().split("-")[0];
  return locales.find(
    (code) =>
      localeMeta[code].htmlLang.toLowerCase() === item.language.toLowerCase() ||
      code === base,
  );
}

/** Publication languages, most covered first, ties in first-seen order. */
export function pressLanguages(): string[] {
  const counts = new Map<string, number>();
  for (const item of pressItems) {
    counts.set(item.language, (counts.get(item.language) ?? 0) + 1);
  }
  return [...counts.keys()].sort(
    (a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0),
  );
}

export const pressOutlets = [...new Set(pressItems.map((item) => item.outlet))];

/** The first mention on record, for the page and the sitemap. */
export const pressFirstPublished = pressItems
  .map((item) => item.publishedAt)
  .reduce((a, b) => (a < b ? a : b));

/** The newest publication or correction, for the sitemap. */
export const pressLastModified = pressItems
  .map((item) => item.updatedAt ?? item.publishedAt)
  .reduce((a, b) => (a > b ? a : b));
