import {expect, test} from "@playwright/test";
import {expectSharpPhoto} from "./photo";

test.use({deviceScaleFactor: 2, viewport: {width: 1440, height: 900}});

test("defers offscreen photos and selects enough pixels for each destination crop", async ({page}) => {
    await page.emulateMedia({reducedMotion: "reduce"});
    const requests: string[] = [];
    page.on("request", request => {
        if (request.resourceType() === "image" && request.url().includes("-cover")) requests.push(request.url());
    });
    await page.goto("destinations");
    await page.evaluate(() => document.fonts.ready);
    const cards = page.locator(".destination-card");
    await expectSharpPhoto(cards.first().locator("img"));
    expect(requests.length).toBeLessThan(await cards.count());

    for (const id of ["rome", "london", "barcelona", "sydney"]) {
        const card = cards.filter({has: page.locator(`img[src$="/${id}-cover.webp"]`)});
        await card.scrollIntoViewIfNeeded();
        await expectSharpPhoto(card.locator("img"));
        await card.click();
        const dialog = page.getByRole("dialog");
        await expectSharpPhoto(dialog.locator("img"));
        const count = () => requests.filter(url => url.includes(`/${id}-cover`)).length;
        const beforeClose = count();
        await page.keyboard.press("Escape");
        await expect(dialog).toBeHidden();
        await expect(card).toBeFocused();
        expect(count()).toBe(beforeClose);
    }

    await cards.filter({has: page.locator('img[src$="/sydney-cover.webp"]')}).click();
    await page.getByRole("dialog").locator('a[href$="/destinations/sydney"]').click();
    await expectSharpPhoto(page.locator("main header figure img"));
});
