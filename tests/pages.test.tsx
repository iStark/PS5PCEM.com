import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
  notFound: () => {
    throw new Error("notFound() called");
  },
}));

import HomePage from "@/app/[locale]/page";
import DownloadPage from "@/app/[locale]/download/page";
import CompatibilityPage from "@/app/[locale]/compatibility/page";
import StatusPage from "@/app/[locale]/status/page";
import MediaPage from "@/app/[locale]/media/page";
import ExtractPage from "@/app/[locale]/extract/page";
import LauncherPage from "@/app/[locale]/launcher/page";
import LanguagesPage from "@/app/[locale]/languages/page";
import PressPage from "@/app/[locale]/press/page";
import GamePage from "@/app/[locale]/games/[slug]/page";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { latestRelease } from "@/data/release";
import { site } from "@/data/site";
import { compatibility, countByTier } from "@/data/compatibility";
import { historyFor } from "@/data/history";
import { subsystems } from "@/data/subsystems";
import { graphicsApis } from "@/data/graphics";
import { pressItems } from "@/data/press";
import {
  commitUrl,
  launcherEnvironment,
  launcherImages,
  launcherLanguages,
  launcherTimeline,
} from "@/data/launcher";
import {
  format,
  getDictionary,
  getGameContent,
  getHistoryContent,
  getTechCopy,
} from "@/i18n";
import { localeMeta, locales, localePath, type Locale } from "@/i18n/config";

/** Server components are async; render the resolved element. */
async function renderPage(
  Page: (props: {
    params: Promise<{ locale: string }>;
  }) => Promise<React.ReactElement>,
  locale: Locale = "en",
) {
  return render(await Page({ params: Promise.resolve({ locale }) }));
}

async function renderGame(slug: string, locale: Locale = "en") {
  return render(
    await GamePage({ params: Promise.resolve({ locale, slug }) }),
  );
}

describe("home page", () => {
  it("presents both renderers, with Vulkan as the default", async () => {
    await renderPage(HomePage);
    const t = getDictionary("en");

    expect(
      screen.getByRole("heading", { name: t.home.graphicsHeading }),
    ).toBeInTheDocument();
    for (const api of graphicsApis) {
      const card = screen
        .getByRole("heading", { level: 3, name: api.label })
        .closest("article") as HTMLElement;
      expect(
        within(card).getByText(
          api.isDefault ? t.home.graphicsDefault : t.home.graphicsExperimental,
        ),
      ).toBeInTheDocument();
      expect(within(card).getByText(api.value)).toBeInTheDocument();
      expect(within(card).getByRole("link")).toHaveAttribute(
        "href",
        `/tech/${api.techSlug}`,
      );
    }
    expect(graphicsApis.filter((api) => api.isDefault).map((api) => api.value)).toEqual([
      "vulkan",
    ]);
  });

  it("leads with the project and its current version", async () => {
    await renderPage(HomePage);
    const t = getDictionary("en");

    expect(
      screen.getByRole("heading", { level: 1, name: t.home.heading }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(new RegExp(latestRelease.version)).length,
    ).toBeGreaterThan(0);
  });

  it("reports the counts from the dataset", async () => {
    await renderPage(HomePage);
    const t = getDictionary("en");
    const counts = countByTier();

    const tested = screen.getByText(t.home.statTested).closest("div");
    expect(
      within(tested as HTMLElement).getByText(String(compatibility.length)),
    ).toBeInTheDocument();

    const done = screen.getByText(t.home.statPlayable).closest("div");
    expect(
      within(done as HTMLElement).getByText(String(counts.playable)),
    ).toBeInTheDocument();
  });

  it("links to localized pages and to YouTube", async () => {
    await renderPage(HomePage);
    const t = getDictionary("en");

    expect(
      screen.getByRole("link", { name: t.home.ctaResults }),
    ).toHaveAttribute("href", "/compatibility");
    expect(
      screen.getByRole("link", { name: t.home.youtubeCta }),
    ).toHaveAttribute("href", site.links.youtube);
  });

  it("keeps the legal notice on the page", async () => {
    await renderPage(HomePage);
    expect(
      screen.getByText(getDictionary("en").home.legalTitle),
    ).toBeInTheDocument();
  });

  it("renders in Russian at /ru", async () => {
    await renderPage(HomePage, "ru");
    const ru = getDictionary("ru");

    expect(
      screen.getByRole("heading", { level: 1, name: ru.home.heading }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: ru.home.ctaResults }),
    ).toHaveAttribute("href", "/ru/compatibility");
  });
});

describe("download page", () => {
  it("offers every published asset with a working GitHub link", async () => {
    await renderPage(DownloadPage);

    for (const asset of latestRelease.assets) {
      expect(screen.getAllByText(asset.fileName).length).toBeGreaterThan(0);
    }

    const downloads = screen.getAllByRole("link", { name: "Download" });
    expect(downloads).toHaveLength(latestRelease.assets.length);
    for (const link of downloads) {
      expect(link.getAttribute("href")).toContain(
        `releases/download/${latestRelease.tag}/`,
      );
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }
  });

  it("publishes the SHA-256 digests for verification", async () => {
    await renderPage(DownloadPage);

    for (const asset of latestRelease.assets) {
      if (asset.sha256) {
        expect(screen.getByText(asset.sha256)).toBeInTheDocument();
      }
    }
  });

  it("explains the code signature", async () => {
    await renderPage(DownloadPage);
    expect(
      screen.getByText(getDictionary("en").download.signingTitle),
    ).toBeInTheDocument();
  });

  it("shows the release history with the latest build marked", async () => {
    await renderPage(DownloadPage);
    expect(screen.getByText("Latest")).toBeInTheDocument();
  });

  it("translates its chrome", async () => {
    await renderPage(DownloadPage, "de");
    const de = getDictionary("de");
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: de.download.requirementsHeading,
      }),
    ).toBeInTheDocument();
  });
});

describe("compatibility page", () => {
  it("frames results as observations, not guarantees", async () => {
    await renderPage(CompatibilityPage);
    const t = getDictionary("en");

    expect(
      screen.getByRole("heading", { level: 1, name: t.compatibility.heading }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/NVIDIA GeForce RTX 3070 Ti/),
    ).toBeInTheDocument();
    expect(screen.getByText(t.compatibility.noticeTitle)).toBeInTheDocument();
  });

  it("credits the emulator's status document as the source", async () => {
    await renderPage(CompatibilityPage);
    expect(
      screen.getByRole("link", {
        name: getDictionary("en").compatibility.sourceLabel,
      }),
    ).toHaveAttribute("href", site.links.projectStatus);
  });

  it("renders every title on record", async () => {
    await renderPage(CompatibilityPage);
    for (const entry of compatibility) {
      expect(
        screen.getByRole("heading", { name: entry.title }),
      ).toBeInTheDocument();
    }
  });
});

describe("title detail page", () => {
  it("shows the result, both lists and the measured timings", async () => {
    await renderGame("ghost-of-yotei");
    const t = getDictionary("en");
    const content = getGameContent("en", "ghost-of-yotei");

    expect(
      screen.getByRole("heading", { level: 1, name: "Ghost of Yōtei" }),
    ).toBeInTheDocument();
    expect(screen.getByText(content.status)).toBeInTheDocument();
    expect(screen.getByText(t.game.strengthsHeading)).toBeInTheDocument();
    expect(screen.getByText(t.game.limitsHeading)).toBeInTheDocument();
    expect(screen.getByText(content.performance!)).toBeInTheDocument();
  });

  it("lists every recorded run, newest first, with its build label", async () => {
    await renderGame("ghost-of-yotei");
    const runs = historyFor("ghost-of-yotei");

    expect(runs.length).toBeGreaterThanOrEqual(5);
    for (const run of runs) {
      const text = getHistoryContent("en", run.id);
      expect(
        screen.getByRole("heading", { name: text.title }),
      ).toBeInTheDocument();
    }

    // The October 13 follow-up is unreleased; October 5 remains in 0.3.3.
    expect(runs[0].date).toBe("2026-10-13");
    expect(runs[0].release).toBeNull();
    const latest = screen.getByRole("heading", {
      name: getHistoryContent("en", runs[0].id).title,
    }).closest("article")!;
    expect(within(latest).getByText("Development build")).toBeInTheDocument();
    expect(
      screen.getAllByText("Release 0.3.3").length,
    ).toBeGreaterThan(0);
  });

  it("labels released Big Helmet Heroes work without versioning the unreleased October run", async () => {
    await renderGame("big-helmet-heroes");
    const header = screen.getByRole("heading", { level: 1 }).closest("header")!;
    expect(within(header).getByText("Development build")).toBeInTheDocument();
    for (const [id, label] of [
      ["bhh-menu-performance-20261010", "Development build"],
      ["bhh-startup", "Release 0.3.3"],
      ["bhh-scalar-history", "Release 0.3.3"],
    ]) {
      const title = getHistoryContent("en", id).title;
      const article = screen.getByRole("heading", { name: title }).closest("article")!;
      expect(within(article).getByText(label)).toBeInTheDocument();
    }
  });

  it("does not assign the preceding release to an unversioned GTA III run", async () => {
    await renderGame("gta-iii-definitive-edition");
    const header = screen.getByRole("heading", { level: 1 }).closest("header")!;
    expect(within(header).getByText("Development build")).toBeInTheDocument();
    expect(within(header).queryByText(/0\.3\.4/)).not.toBeInTheDocument();
    const title = getHistoryContent("en", "gta3-startup-reflections").title;
    const article = screen.getByRole("heading", { name: title }).closest("article")!;
    expect(within(article).getByText("Development build")).toBeInTheDocument();
    expect(within(article).queryByText(/0\.3\.4/)).not.toBeInTheDocument();
  });

  it("links each run to the report that backs it", async () => {
    await renderGame("subnautica-below-zero");
    const t = getDictionary("en");

    const reports = screen.getAllByRole("link", {
      name: new RegExp(t.common.readReport),
    });
    expect(reports.length).toBeGreaterThan(0);
    for (const link of reports) {
      expect(link.getAttribute("href")).toContain("github.com/iStark/PS5PCEM");
      expect(link).toHaveAttribute("target", "_blank");
    }
  });

  it("renders a capture gallery from the runs that published one", async () => {
    await renderGame("big-helmet-heroes");
    // The section eyebrow reads "Captures" too, so match the heading itself.
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: getDictionary("en").game.capturesHeading,
      }),
    ).toBeInTheDocument();

    for (const image of screen.getAllByRole("img")) {
      expect(image.getAttribute("alt")?.length ?? 0).toBeGreaterThan(10);
    }
  });

  it("shows a breadcrumb trail back to the list", async () => {
    await renderGame("reanimal");
    const t = getDictionary("en");

    const crumbs = screen.getByRole("navigation", {
      name: t.nav.compatibility,
    });
    expect(
      within(crumbs).getByRole("link", { name: t.nav.home }),
    ).toHaveAttribute("href", "/");
    expect(
      within(crumbs).getByRole("link", { name: t.nav.compatibility }),
    ).toHaveAttribute("href", "/compatibility");
    // The current page is named but not linked.
    expect(within(crumbs).getByText("REANIMAL")).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("renders a title with no capture of its own", async () => {
    await renderGame("pistol-whip");
    expect(
      screen.getByRole("heading", { level: 1, name: "Pistol Whip" }),
    ).toBeInTheDocument();
  });

  it("renders in Russian with Russian prose and links", async () => {
    await renderGame("ghost-of-yotei", "ru");
    const ru = getDictionary("ru");

    expect(screen.getByText(ru.game.strengthsHeading)).toBeInTheDocument();
    expect(
      screen.getByText(getGameContent("ru", "ghost-of-yotei").status),
    ).toBeInTheDocument();
    const crumbs = screen.getByRole("navigation", {
      name: ru.nav.compatibility,
    });
    expect(
      within(crumbs).getByRole("link", { name: ru.nav.compatibility }),
    ).toHaveAttribute("href", "/ru/compatibility");
    expect(
      within(crumbs).getByRole("link", { name: ru.nav.home }),
    ).toHaveAttribute("href", "/ru");
  });

  it("calls notFound() for a slug that is not on record", async () => {
    await expect(
      GamePage({ params: Promise.resolve({ locale: "en", slug: "bloodborne" }) }),
    ).rejects.toThrow("notFound() called");
  });
});

describe("status page", () => {
  it.each(locales)("lists subsystems and links their technology articles in %s", async (locale) => {
    await renderPage(StatusPage, locale);
    const tech = getTechCopy(locale);

    for (const subsystem of subsystems) {
      expect(
        screen.getByRole("heading", { name: subsystem.name }),
      ).toBeInTheDocument();
      const article = screen.getByRole("heading", { name: subsystem.name }).closest("article")!;
      if (subsystem.techArticles.length > 0) {
        for (const slug of subsystem.techArticles) {
          expect(within(article).getByRole("link", { name: tech[slug].title }))
            .toHaveAttribute("href", localePath(locale, `/tech/${slug}`));
        }
      } else {
        expect(within(article).getByRole("link"))
          .toHaveAttribute("href", localePath(locale, "/tech"));
      }
    }
    expect(
      screen.getAllByText(getDictionary(locale).status.stateDeferred).length,
    ).toBeGreaterThan(0);
  });

  it("says plainly what is not claimed", async () => {
    await renderPage(StatusPage);
    expect(
      screen.getByText(getDictionary("en").status.notClaimedTitle),
    ).toBeInTheDocument();
  });
});

describe("media page", () => {
  it("captions runs and links them to their title", async () => {
    await renderPage(MediaPage);
    const t = getDictionary("en");

    expect(screen.getByText(t.media.timelineHeading)).toBeInTheDocument();
    expect(screen.getByText(t.media.galleryHeading)).toBeInTheDocument();
    expect(
      screen
        .getAllByRole("link")
        .some((link) => link.getAttribute("href")?.startsWith("/games/")),
    ).toBe(true);
  });

  it("links to the YouTube channel", async () => {
    await renderPage(MediaPage);
    expect(
      screen
        .getAllByRole("link")
        .filter((link) => link.getAttribute("href") === site.links.youtube)
        .length,
    ).toBeGreaterThan(0);
  });
});

describe("extract page", () => {
  it("states that retail packages are out of scope", async () => {
    await renderPage(ExtractPage);
    const t = getDictionary("en");
    expect(screen.getByText(t.extract.noticeTitle)).toBeInTheDocument();
    expect(screen.getByText(t.extract.noticeBody)).toBeInTheDocument();
  });
});

describe("launcher page", () => {
  it("describes each launcher page and every variable it passes to game-run", async () => {
    await renderPage(LauncherPage);
    const t = getDictionary("en");

    expect(
      screen.getByRole("heading", { level: 1, name: t.launcher.heading }),
    ).toBeInTheDocument();
    for (const title of [
      t.launcher.library.title,
      t.launcher.controls.title,
      t.launcher.saves.title,
      t.launcher.settings.title,
    ]) {
      expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
    }
    for (const variable of launcherEnvironment) {
      expect(screen.getByText(variable.name)).toBeInTheDocument();
    }
  });

  it("links each released step to its notes and each development step to its commit", async () => {
    await renderPage(LauncherPage);
    const t = getDictionary("en");

    for (const entry of launcherTimeline) {
      if (entry.version !== null) {
        const link = screen.getAllByRole("link", {
          name: format(t.common.release, { version: entry.version }),
        })[0];
        expect(link.getAttribute("href")).toContain(
          `docs/release-notes/v${entry.version}.md`,
        );
      } else {
        expect(
          screen.getByRole("link", {
            name: `${t.common.developmentBuild} · ${entry.commit}`,
          }),
        ).toHaveAttribute("href", commitUrl(entry.commit));
      }
    }
  });

  it("explains the Vulkan / DirectX 12 choice and links to the backend article", async () => {
    await renderPage(LauncherPage);
    const t = getDictionary("en");

    expect(
      screen.getByRole("heading", { name: t.launcher.graphicsHeading }),
    ).toBeInTheDocument();
    expect(screen.getByAltText(t.launcher.graphicsAlt)).toHaveAttribute(
      "src",
      expect.stringContaining(encodeURIComponent(launcherImages.graphicsApi.src)),
    );
    expect(screen.getByRole("link", { name: t.home.d3d12Cta })).toHaveAttribute(
      "href",
      "/tech/d3d12",
    );
  });

  it("explains the FPS limit with the caps it was measured at", async () => {
    await renderPage(LauncherPage);
    const t = getDictionary("en");

    expect(
      screen.getByRole("heading", { name: t.launcher.fpsHeading }),
    ).toBeInTheDocument();
    expect(screen.getByText(t.launcher.fpsMeasured)).toBeInTheDocument();
    expect(screen.getByAltText(t.launcher.fpsAlt)).toHaveAttribute(
      "src",
      expect.stringContaining(encodeURIComponent(launcherImages.fpsLimit.src)),
    );
    expect(screen.getByText("PS5_FPS_LIMIT")).toBeInTheDocument();
  });
});

describe("languages page", () => {
  it("lists every launcher language in launcher order, each in its own script", async () => {
    await renderPage(LanguagesPage);

    const names = screen.getAllByRole("rowheader");
    expect(names.map((cell) => cell.textContent)).toEqual(
      launcherLanguages.map((language) => localeMeta[language.locale].nativeName),
    );
    expect(launcherLanguages.map((language) => language.locale)).toEqual([...locales]);
    expect(launcherLanguages.map((language) => language.launcherId)).toEqual(
      locales.map((_, index) => index),
    );
    const tagged = names.map((cell) => cell.querySelector("[lang]"));
    expect(tagged.map((name) => name?.getAttribute("lang"))).toEqual(
      launcherLanguages.map((language) => localeMeta[language.locale].htmlLang),
    );
    const arabic = tagged.find((name) => name?.getAttribute("lang") === "ar");
    expect(arabic).toHaveAttribute("dir", "rtl");
  });

  it("links every row to the same page in that language", async () => {
    await renderPage(LanguagesPage, "ja");
    for (const code of locales) {
      expect(
        screen.getByRole("link", { name: localePath(code) }),
      ).toHaveAttribute("href", localePath(code, "/languages"));
    }
  });
});

describe("press page", () => {
  it("links every headline to the original, tagged with its own language", async () => {
    await renderPage(PressPage);
    for (const item of pressItems) {
      const link = screen.getByRole("link", { name: item.headline });
      expect(link).toHaveAttribute("href", item.url);
      expect(link).toHaveAttribute("lang", item.language);
      expect(link).toHaveAttribute("target", "_blank");
    }
  });

  it("leads with coverage written in the reader's language", async () => {
    await renderPage(PressPage, "fr");
    const p = getDictionary("fr").press;
    const own = screen
      .getByRole("heading", { level: 2, name: p.ownHeading })
      .closest("section") as HTMLElement;
    const other = screen
      .getByRole("heading", { level: 2, name: p.otherHeading })
      .closest("section") as HTMLElement;

    for (const item of pressItems) {
      const [inside, outside] = item.language === "fr" ? [own, other] : [other, own];
      expect(within(inside).getByRole("link", { name: item.headline })).toBeInTheDocument();
      expect(within(outside).queryByRole("link", { name: item.headline })).toBeNull();
    }
  });

  it("says so when nothing is written in the reader's language yet", async () => {
    await renderPage(PressPage, "ru");
    const p = getDictionary("ru").press;
    expect(screen.getByText(p.ownEmptyTitle)).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(pressItems.length);
  });

  it("credits republished copies and the outlets' own words", async () => {
    await renderPage(PressPage);
    for (const item of pressItems) {
      if (item.syndicated) {
        expect(
          screen.getByRole("link", { name: item.syndicated.outlet }),
        ).toHaveAttribute("href", item.syndicated.url);
      }
      if (item.quote) {
        expect(screen.getByText(item.quote)).toHaveAttribute("lang", item.language);
      }
    }
  });
});

describe("site chrome", () => {
  it("marks the current page in the navigation", () => {
    render(<SiteHeader locale="en" />);
    const home = screen.getAllByRole("link", {
      name: getDictionary("en").nav.home,
    })[0];
    expect(home).toHaveAttribute("aria-current", "page");
  });

  it("offers all twelve languages, pointing at the same page", async () => {
    const user = userEvent.setup();
    render(<SiteHeader locale="en" />);

    // The header renders a switcher for desktop and one for narrow screens;
    // open the first and read only its menu.
    const trigger = screen.getAllByRole("button", {
      name: getDictionary("en").common.chooseLanguage,
    })[0];
    await user.click(trigger);

    const menu = screen.getAllByRole("menu")[0];
    const items = within(menu).getAllByRole("menuitem");
    expect(items).toHaveLength(12);
    expect(items.map((item) => item.getAttribute("href"))).toEqual([
      "/",
      "/ru",
      "/de",
      "/fr",
      "/zh",
      "/es",
      "/ar",
      "/pt",
      "/tr",
      "/ja",
      "/hi",
      "/ko",
    ]);
  });

  it("navigates within the active locale", () => {
    render(<SiteHeader locale="ru" />);
    const ru = getDictionary("ru");
    expect(
      screen.getAllByRole("link", { name: ru.nav.compatibility })[0],
    ).toHaveAttribute("href", "/ru/compatibility");
  });

  it("links the press page from the footer", () => {
    render(<SiteFooter locale="ru" />);
    expect(
      screen.getByRole("link", { name: getDictionary("ru").nav.press }),
    ).toHaveAttribute("href", "/ru/press");
  });

  it("carries the license and non-affiliation notice in the footer", () => {
    render(<SiteFooter locale="en" />);
    const t = getDictionary("en");
    expect(screen.getByText(t.footer.licenseLink)).toBeInTheDocument();
    expect(screen.getByText(t.footer.notAffiliated)).toBeInTheDocument();
  });

  it("opens external community links safely", () => {
    render(<SiteFooter locale="en" />);
    const youtube = screen
      .getAllByRole("link", { name: getDictionary("en").common.youtube })
      .at(0) as HTMLAnchorElement;
    expect(youtube).toHaveAttribute("href", site.links.youtube);
    expect(youtube).toHaveAttribute("target", "_blank");
    expect(youtube.getAttribute("rel")).toContain("noopener");
  });

  it("translates the footer", () => {
    render(<SiteFooter locale="ar" />);
    const ar = getDictionary("ar");
    expect(screen.getByText(ar.footer.notAffiliated)).toBeInTheDocument();
  });
});
