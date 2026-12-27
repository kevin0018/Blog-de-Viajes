import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it, vi } from "vitest";
import {localizedPagePaths} from "~/utils/site";
import TravelCover from "~/components/TravelCover.vue";
import AboutPage from "~/pages/about.vue";
import HomePage from "~/pages/index.vue";
import JournalPage from "~/pages/blog/index.vue";
import DestinationsPage from "~/pages/destinations/index.vue";
import { destinations, homeDestinationIds, coverDestinationIds } from "~/data/destinations";
import { articles, planningArticles } from "~/data/articles";

vi.mock("~/data/destinations", async (importOriginal) => {
    const source = await importOriginal<typeof import("~/data/destinations")>();
    const extra = {...source.destinations[0]!, id: "test-city", nombre: "Ciudad de prueba"};
    return {
        ...source,
        destinations: [...source.destinations, extra],
        homeDestinationIds: [...source.homeDestinationIds, extra.id],
        coverDestinationIds: [...source.coverDestinationIds, extra.id],
    };
});

vi.mock("~/data/articles", async (importOriginal) => {
    const source = await importOriginal<typeof import("~/data/articles")>();
    const extra = {...source.planningArticles[0]!, slug: "test-note", titulo: "Nota de prueba"};
    return {
        ...source,
        articles: [...source.articles, extra],
        planningArticles: [...source.planningArticles, extra],
    };
});

describe("travel content totals with an additional city and article", () => {
    it("adds a page per language to the generated routes and sitemap for each new entry", () => {
        const original = localizedPagePaths(destinations.slice(0, -1), articles.slice(0, -1));
        const expanded = localizedPagePaths(destinations, articles);
        expect(expanded.filter(path => !original.includes(path))).toEqual([
            "/blog/test-note", "/destinations/test-city", "/en/blog/test-note", "/en/destinations/test-city",
        ]);
        expect(new Set(expanded).size).toBe(expanded.length);
    });

    it("counts the full catalogue separately from both homepage selections", async () => {
        const about = await mountSuspended(AboutPage);
        expect(about.text()).toContain(`una de las ${destinations.length} ciudades`);

        const catalogue = await mountSuspended(DestinationsPage);
        expect(catalogue.findAll(".destination-card")).toHaveLength(destinations.length);
        expect(catalogue.text()).toContain(`${destinations.length} destinos encontrados`);
        expect(catalogue.text()).toContain("Ciudad de prueba");

        const home = await mountSuspended(HomePage);
        expect(home.get("#destinos-home h2").text()).toBe(`${homeDestinationIds.length} escapadas`);
        expect(home.findAll("#destinos-home article")).toHaveLength(homeDestinationIds.length);

        const cover = await mountSuspended(TravelCover);
        expect(cover.text()).toContain(`${destinations.length} ciudades`);
        const progress = cover.get(".cover-controls div[aria-hidden=true]");
        const total = String(coverDestinationIds.length).padStart(2, "0");
        expect(progress.text().trim().endsWith(total)).toBe(true);
        await cover.get("button").trigger("click");
        expect(cover.text()).toContain("Ciudad de prueba");
        expect(progress.text().trim().startsWith(total)).toBe(true);
    });

    it("counts the journal entries that match the selected filter", async () => {
        const journal = await mountSuspended(JournalPage);
        const count = journal.get("[aria-live=polite]");
        expect(count.text()).toBe(`${articles.length} lecturas`);
        await journal.findAll("button").find(button => button.text() === "Antes de salir")!.trigger("click");
        expect(count.text()).toBe(`${planningArticles.length} lecturas`);
        expect(journal.findAll("article")).toHaveLength(planningArticles.length);
        expect(journal.text()).toContain("Nota de prueba");
    });
});
