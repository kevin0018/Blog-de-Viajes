import { expect, test } from "@playwright/test";

test.beforeEach(async ({context}) => {
    await context.addCookies([{
        name: "travel_blog_locale",
        value: "es",
        url: "http://127.0.0.1:3000",
    }]);
});

test("server-renders the travel planner without overflowing on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await page.goto("./");
    expect(response?.status()).toBe(200);
    expect(await response?.text()).toContain('id="home-hero-title"');

    await expect(page.getByRole("heading", { name: "¿Adónde nos vamos?" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Explorar destinos" })).toHaveAttribute(
        "href",
        "/Blog-de-Viajes/destinations",
    );
    await expect(page.locator("header.relative").getByRole("link", {name: "Inicio"})).toHaveAttribute(
        "href",
        "/Blog-de-Viajes/",
    );

    const cover = page.locator("header.relative img[fetchpriority=high]");
    await expect.poll(() => cover.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    expect(await cover.evaluate((image: HTMLImageElement) => image.currentSrc)).toMatch(/lisbon-960\.(avif|webp)$/);

    const stories = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Del cuaderno" }) });
    const cards = stories.getByRole("article");
    await expect(cards).toHaveCount(2);
    await page.evaluate(() => document.fonts.ready);
    for (const card of await cards.all()) {
        const labelBottom = await card.getByRole("paragraph").first().evaluate(el => el.getBoundingClientRect().bottom);
        const titleTop = await card.getByRole("heading").evaluate(el => el.getBoundingClientRect().top);
        expect(titleTop - labelBottom).toBeGreaterThanOrEqual(32);
    }

    const viewport = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(viewport.scrollWidth).toBe(viewport.clientWidth);
});

test("keeps the home experience still when reduced motion is requested", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const title = page.locator("#home-hero-title");
    await expect(title).toBeVisible();
    await expect(title).toHaveCSS("animation-name", "none");
    await expect(page.getByRole("link", { name: "Lisboa, Portugal" })).toBeVisible();
    await page.getByRole("button", { name: "Portada siguiente" }).click();
    await page.getByRole("link", { name: "Barcelona, España" }).click();
    await expect(page.getByRole("heading", { name: "Barcelona", exact: true })).toBeVisible();
});

test("does not reset a manual scroll after opening the travel journal", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Leer el cuaderno" }).click();
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.getByRole("heading", { name: "Cuaderno de viaje" })).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(500);

    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
});

test.describe("high-density covers", () => {
    test.use({ deviceScaleFactor: 2 });

    for (const viewport of [{width: 390, height: 844}, {width: 1440, height: 900}, {width: 2560, height: 1440}]) {
        test(`loads one Barcelona image at ${viewport.width}px only after selection`, async ({ page }) => {
            const requests: string[] = [];
            page.on("request", request => {
                if (request.url().includes("/barcelona-cover")) requests.push(request.url());
            });
            await page.setViewportSize(viewport);
            await page.goto("./");
            const cover = page.locator("header.relative img[fetchpriority=high]");
            await expect(cover).toHaveAttribute("src", /lisbon\.webp$/);
            expect(requests).toHaveLength(0);
            await page.getByRole("button", {name: "Portada siguiente"}).click();
            await expect(cover).toHaveAttribute("src", /barcelona-cover\.webp$/);
            const density = await cover.evaluate(async (image: HTMLImageElement) => {
                await image.decode();
                // Reading the selected file without srcset gives its physical pixel dimensions.
                const source = new Image();
                source.src = image.currentSrc;
                await source.decode();
                return Math.min(source.naturalWidth / image.clientWidth, source.naturalHeight / image.clientHeight);
            });
            expect(density).toBeGreaterThanOrEqual(2);
            expect(requests).toHaveLength(1);
        });
    }
});
