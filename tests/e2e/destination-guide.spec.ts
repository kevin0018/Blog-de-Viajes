import {expect, test} from "@playwright/test";

test("opens a city from the bento and follows its journal story", async ({page}) => {
    await page.goto("destinations");
    const kyoto = page.getByRole("button", {name: "Abrir guía rápida de Kioto"});
    await kyoto.click();
    const preview = page.getByRole("dialog", {name: "Kioto"});
    await expect(preview.getByRole("listitem")).toHaveCount(3);
    await expect(preview.getByRole("link", {name: "Unsplash"})).toHaveAttribute("href", /^https:\/\/unsplash.com\//);
    await page.keyboard.press("Escape");
    await expect(kyoto).toBeFocused();
    await expect(preview).toBeHidden();
    await kyoto.press("Enter");
    await preview.getByRole("link", {name: "Ver guía completa"}).click();
    await expect(page).toHaveURL(/\/destinations\/kyoto$/);
    await expect(page.getByRole("heading", {level: 1, name: "Kioto", exact: true})).toBeVisible();
    await page.getByRole("link", {name: /Kioto al otro lado de los torii/}).click();
    await expect(page).toHaveURL(/\/blog\/kyoto-beyond-the-torii$/);
});

test("jumps straight from a mobile quick guide to a custom itinerary", async ({page}) => {
    await page.setViewportSize({width: 360, height: 800});
    await page.emulateMedia({reducedMotion: "reduce"});
    await page.goto("en/destinations");
    await page.getByRole("button", {name: /quick guide.*London/i}).click();
    await page.getByRole("dialog").getByRole("link", {name: "Itinerary"}).click();
    await expect(page).toHaveURL(/\/en\/destinations\/london#itinerary$/);
    const planner = page.locator("#itinerary");
    await expect(planner.getByRole("heading", {name: "Design your escape to London"})).toBeInViewport();
    await planner.getByRole("button", {name: "1 day", exact: true}).click();
    await planner.getByRole("button", {name: "Remove Borough Market"}).click();
    await planner.getByRole("button", {name: "Remove South Kensington"}).click();
    await expect(planner.getByText("1 stop · 1 day")).toBeVisible();
    await planner.getByRole("button", {name: "Copy link"}).click();
    await expect(page).toHaveURL(/\?dias=1&paradas=westminster#itinerary$/);
    await expect(page.locator("main aside")).toHaveCount(0);
});
