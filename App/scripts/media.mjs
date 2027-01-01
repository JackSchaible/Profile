/**
 * Builds web derivatives from the private archive. Originals are only read.
 *
 *   npm run media -- ../../ethan-archive
 *
 * Output is gitignored until each image is cleared for publication.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const archive = process.argv[2];
if (!archive) {
  console.error("Usage: npm run media -- <path to ethan-archive>");
  process.exit(1);
}

const media = JSON.parse(
  await readFile("app/a-boy-named-ethan/content/media.json", "utf8"),
);
const out = "public/media/a-boy-named-ethan";
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const manifest = {};
for (const [id, { source, crop }] of Object.entries(media)) {
  const input = await readFile(path.join(archive, source));
  const meta = await sharp(input).metadata();
  const width = crop?.width ?? meta.width;
  const height = crop?.height ?? meta.height;
  // Never upscale.
  const widths = [...new Set([640, 1280, 2048].map((w) => Math.min(w, width)))];
  const sources = [];
  for (const target of widths) {
    let image = sharp(input);
    if (crop) image = image.extract(crop);
    const data = await image
      .resize({ width: target })
      .webp({ quality: 84 })
      .toBuffer();
    // Hashed names: the deploy marks non-HTML files immutable for a year.
    const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
    const name = `${id}-${target}.${hash}.webp`;
    await writeFile(path.join(out, name), data);
    sources.push({ src: `/media/a-boy-named-ethan/${name}`, width: target });
  }
  manifest[id] = { width, height, sources };
  console.log(`${id}: ${width}x${height} -> ${widths.join(", ")}`);
}
await writeFile(path.join(out, "manifest.json"), JSON.stringify(manifest));
