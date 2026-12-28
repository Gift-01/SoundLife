/**
 * Prepares generated or photographed images for the homepage.
 *
 *   npm run images:home -- "C:/path/to/folder"
 *
 * The folder holds PNG, JPEG or WebP files with the names below (any of those extensions). Each is
 * cropped to its slot's shape, resized and saved as a real WebP in public/images/home/. Missing
 * files are skipped, and an image smaller than its slot is reported rather than enlarged. Next's
 * cache of optimised images is then cleared, because it would otherwise keep showing the previous
 * picture for a filename that has been replaced.
 */
import fs from "node:fs";
import path from "node:path";

import sharp from "sharp";

const wide = { width: 2400, height: 1350 };
const standard = { width: 1600, height: 1200 };
const portrait = { width: 1200, height: 1500 };

const slots = {
  "lifesound-hero-studio": wide,
  "lifesound-mixing-console": standard,
  "lifesound-vocal-booth": standard,
  "lifesound-audio-engineering": standard,
  "lifesound-studio-equipment": standard,
  "lifesound-studio-atmosphere": wide,
  "lifesound-production-process": standard,
  "lifesound-engineer-portrait": portrait,
};

const source = process.argv[2];
if (!source || !fs.existsSync(source)) {
  console.error('Give the folder that holds the images: npm run images:home -- "C:/path/to/folder"');
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..");
const output = path.join(root, "public", "images", "home");
if (path.resolve(source) === path.resolve(output)) {
  console.error("Use a folder other than public/images/home, so the originals are kept.");
  process.exit(1);
}

await Promise.all(
  Object.entries(slots).map(async ([name, slot]) => {
    const file = [".png", ".jpg", ".jpeg", ".webp"]
      .map((extension) => path.join(source, name + extension))
      .find((candidate) => fs.existsSync(candidate));
    if (!file) return console.log(`missing  ${name}`);

    const { width, height } = (await sharp(file).rotate().toBuffer({ resolveWithObject: true })).info;
    const scale = Math.min(1, width / slot.width, height / slot.height);
    const { size, ...saved } = await sharp(file)
      .rotate()
      .resize(Math.round(slot.width * scale), Math.round(slot.height * scale), { fit: "cover" })
      .webp({ quality: 80 })
      .toFile(path.join(output, `${name}.webp`));

    const note = scale < 1 ? `  (smaller than the ideal ${slot.width}x${slot.height})` : "";
    console.log(`saved    ${name}.webp ${saved.width}x${saved.height} ${Math.round(size / 1024)} KB${note}`);
  }),
);

for (const cache of [".next/cache/images", ".next/dev/cache/images"]) {
  fs.rmSync(path.join(root, cache), { recursive: true, force: true });
}
