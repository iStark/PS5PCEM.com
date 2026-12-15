import { describe, expect, it } from "vitest";
import {
  pressFirstPublished,
  pressItems,
  pressLanguages,
  pressLastModified,
  pressLocale,
  pressOutlets,
} from "@/data/press";
import { format, getDictionary } from "@/i18n";
import { locales } from "@/i18n/config";

describe("press data", () => {
  it("lists publications newest first", () => {
    const dates = pressItems.map((item) => item.publishedAt);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const item of pressItems) {
      expect(item.publishedAt, item.key).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (item.updatedAt) {
        expect(item.updatedAt > item.publishedAt, item.key).toBe(true);
      }
    }
    expect(pressFirstPublished).toBe(dates.at(-1));
    expect(pressLastModified >= dates[0]).toBe(true);
  });

  it("links every entry to a distinct original over HTTPS", () => {
    const urls = pressItems.map((item) => item.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(new Set(pressItems.map((item) => item.key)).size).toBe(pressItems.length);
    for (const item of pressItems) {
      expect(item.url, item.key).toMatch(/^https:\/\//);
      expect(item.outletUrl, item.key).toMatch(/^https:\/\//);
      if (item.syndicated) {
        expect(item.syndicated.url, item.key).toMatch(/^https:\/\//);
      }
      expect(item.headline.length, item.key).toBeGreaterThan(0);
      expect(item.author.length, item.key).toBeGreaterThan(0);
    }
  });

  it("tags every publication with a valid language", () => {
    for (const item of pressItems) {
      expect(() => Intl.getCanonicalLocales(item.language), item.key).not.toThrow();
    }
    expect(pressLanguages()).toEqual(["fr", "en"]);
    expect(pressOutlets).toEqual(["Emu-France", "Gadget Review", "Held Games", "EmuTalk"]);
  });

  it("maps publication languages onto the site's languages", () => {
    expect(pressLocale({ language: "fr" })).toBe("fr");
    expect(pressLocale({ language: "en-GB" })).toBe("en");
    expect(pressLocale({ language: "zh-Hans" })).toBe("zh");
    expect(pressLocale({ language: "pl" })).toBeUndefined();
  });

  it("summarises every publication in every language", () => {
    for (const locale of locales) {
      const p = getDictionary(locale).press;
      for (const item of pressItems) {
        const summary = p.items[item.key];
        expect(summary.length, `${locale} ${item.key}`).toBeGreaterThan(20);
        // Only release coverage names a version, and it always comes from the data.
        expect(summary.includes("{version}"), `${locale} ${item.key}`).toBe(
          item.version !== undefined,
        );
        const filled = format(summary, { version: item.version ?? "" });
        expect(filled, `${locale} ${item.key}`).not.toMatch(/\{\w+\}/);
      }
    }
  });
});
