import sharp from "sharp";
import {expect, it} from "vitest";
import {destinations} from "~/data/destinations";
import photos from "~/data/destination-photos.json";

it("publishes AVIF and WebP at their advertised widths without enlarging the source", async () => {
    for (const {id} of destinations) {
        const {height, widths} = photos[id as keyof typeof photos];
        const name = `${id}-cover`;
        const original = await sharp(`assets/images/${name}.jpg`).metadata();
        expect(original).toMatchObject({width: widths.at(-1), height});
        expect(widths).toEqual([...new Set(widths)].sort((a, b) => a - b));

        for (const width of widths) {
            const basename = width === original.width ? name : `${name}-${width}`;
            for (const extension of ["avif", "webp"]) {
                const file = `public/assets/images/${basename}.${extension}`;
                const image = await sharp(file).metadata();
                expect(image.width, file).toBe(width);
                expect(Math.abs(image.height - width * height / original.width), file).toBeLessThan(1);
            }
        }
    }
});
