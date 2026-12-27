import { expect, test } from "@playwright/test";
import { articles, planningArticles } from "../../data/articles";

test("filters the journal and opens a city guide from a story", async ({ page }) => {
    await page.goto("blog");
    const posts = page.getByRole("main").getByRole("article");
    await expect(posts).toHaveCount(articles.length);
    await page.getByRole("button", { name: "Antes de salir" }).click();
    await expect(posts).toHaveCount(planningArticles.length);
    await expect(posts.getByRole("link", { name: "Kioto al otro lado de los torii" })).toHaveCount(0);

    await page.getByRole("button", { name: "Crónicas" }).click();
    await expect(posts).toHaveCount(articles.length - planningArticles.length);
    await posts.getByRole("link", { name: "Kioto al otro lado de los torii" }).click();
    await expect(page).toHaveURL(/\/blog\/kyoto-beyond-the-torii$/);
    await page.getByRole("navigation", { name: "En esta lectura" }).getByRole("link").nth(1).press("Enter");
    await expect(page).toHaveURL(/#section-2$/);
    await expect(page.locator("#section-2")).toBeFocused();
    await expect(page.getByRole("heading", { name: "Comer entre dos paseos" })).toBeInViewport();
    await page.getByRole("link", { name: "Explorar Kioto" }).last().click();
    await expect(page).toHaveURL(/\/destinations\/kyoto$/);
    await expect(page.getByRole("heading", { name: "Kioto", exact: true })).toBeVisible();
});

test("keeps English links and reading order on a narrow screen", async ({ page }) => {
    await page.setViewportSize({width: 360, height: 800});
    await page.goto("en/blog");
    await page.getByRole("button", { name: "City stories" }).click();
    await page.getByRole("link", { name: "Kyoto beyond the torii gates" }).click();
    await expect(page.getByRole("link", { name: "Explore Kyoto" }).first()).toHaveAttribute(
        "href", "/Blog-de-Viajes/en/destinations/kyoto",
    );
    await page.getByRole("link", { name: /Next story/ }).click();
    await expect(page).toHaveURL(/\/en\/blog\/mexico-city-centro-walk$/);
    await expect(page.getByRole("heading", { name: /From the Zócalo/ })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
