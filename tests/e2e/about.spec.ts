import {expect, test} from "@playwright/test";

test("takes readers from the author's introduction to the Kyoto walk", async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto("en/");
    const intro = page.locator("main section").filter({has: page.getByRole("heading", {name: "About me"})});
    await expect(intro).toContainText("Hey, I’m Kevin, the developer behind this website.");
    const photo = intro.getByRole("img");
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate((image: HTMLImageElement) => image.decode());
    expect((await photo.boundingBox())!.width).toBeLessThan(195);
    await intro.getByRole("link", {name: "Meet the author", exact: true}).click();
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
