import {expect, type Locator} from "@playwright/test";

export async function expectSharpPhoto(locator: Locator) {
    await expect.poll(() => locator.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    const density = await locator.evaluate(async (image: HTMLImageElement) => {
        // Reading the selected file without srcset gives its physical pixel dimensions.
        const source = new Image();
        source.src = image.currentSrc;
        await source.decode();
        return Math.min(source.naturalWidth / image.clientWidth, source.naturalHeight / image.clientHeight);
    });
    expect(density).toBeGreaterThanOrEqual(2);
}
