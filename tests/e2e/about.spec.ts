import {expect, test} from "@playwright/test";

test("takes readers from the author's introduction to the Kyoto walk", async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto("en/");
    await expect(page.locator("main a[href$='/about']")).toHaveCount(0);
    await expect(page.locator("main section").last().getByRole("heading", {name: "From the journal"})).toBeVisible();
    await page.getByRole("button", {name: "Open or close navigation"}).click();
    await page.locator("#mobile-navigation").getByRole("link", {name: /About/}).click();
    await expect(page).toHaveURL(/\/en\/about$/);
    await expect(page.getByRole("heading", {level: 1, name: "Hey, I’m Kevin, the developer behind this website.", exact: true})).toBeVisible();
    const plan = page.getByRole("link", {name: "Plan my route"});
    await expect(plan).toBeInViewport({ratio: 1});
    await expect(plan).toHaveAttribute("href", "/Blog-de-Viajes/en/destinations");
    await page.getByRole("link", {name: "Read the Kyoto walk"}).click();
    await expect(page).toHaveURL(/\/en\/blog\/kyoto-beyond-the-torii$/);
    await expect(page.getByRole("heading", {name: "Kyoto beyond the torii gates"})).toBeVisible();
});

test("keeps the route action above the fold on a laptop", async ({page}) => {
    await page.setViewportSize({width: 1366, height: 768});
    await page.goto("about");
    await expect(page.getByRole("heading", {level: 1, name: "Ey, soy Kevin, el desarrollador de esta web", exact: true})).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const plan = page.getByRole("link", {name: "Planear mi ruta"});
    await expect(plan).toBeInViewport({ratio: 1});
    await plan.click();
    await expect(page).toHaveURL(/\/Blog-de-Viajes\/destinations$/);
    await expect(page.getByRole("heading", {name: "Destinos", level: 1})).toBeVisible();
});
