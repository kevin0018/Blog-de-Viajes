import { readdir } from "node:fs/promises";
import { extname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import variants from "../data/image-variants.json" with { type: "json" };

const imagesDirectory = fileURLToPath(new URL("../public/assets/images/", import.meta.url));
// Large originals stay outside the static site. Older JPGs also serve as social images.
const sources = [fileURLToPath(new URL("../assets/images/", import.meta.url)), imagesDirectory];
const requested = process.argv.slice(2);
let generated = 0;

for (const directory of sources) {
    for (const file of await readdir(directory)) {
        if (![".jpg", ".jpeg"].includes(extname(file).toLowerCase())) continue;
        const { name } = parse(file);
        if (requested.length && !requested.includes(name)) continue;

        const source = join(directory, file);
        const original = (await sharp(source).metadata()).width;
        const header = name === "header-bg-1920";
        const widths = variants[name] ?? (header ? [640, 1440, 1920] : [original]);
        if (widths.at(-1) !== original) throw new Error(`Incorrect source width for ${file}`);

        for (const width of widths) {
            const fullSize = width === original;
            const basename = fullSize ? name : `${header ? "header-bg" : name}-${width}`;
            const image = sharp(source);
            if (!fullSize) image.resize({ width, withoutEnlargement: true });
            const cover = name === "barcelona-cover";
            await Promise.all([
                image.clone().webp({ quality: cover ? 73 : fullSize ? 78 : 76, effort: 5 })
                    .toFile(join(imagesDirectory, `${basename}.webp`)),
                image.clone().avif({ quality: cover ? 44 : 50, effort: 5 })
                    .toFile(join(imagesDirectory, `${basename}.avif`)),
            ]);
            generated += 2;
        }
    }
}

if (!generated) throw new Error("No matching source images.");
console.log(`Generated ${generated} optimized images in ${join("public", "assets", "images")}.`);
