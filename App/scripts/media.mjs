/**
 * Builds web derivatives from the private archive. Originals are only read.
 *
 *   npm run media -- ../../ethan-archive
 *
 * Entries marked "approved" in content/media.json are written to
 * public/ethan/<chapter>/ and recorded, with their archival source, in
 * content/published.json: commit both. Everything else goes to the gitignored
 * public/ethan-preview/ for local review.
 *
 * WebP keeps transparency. Set "lossless": true on an entry that needs it.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const LARGE_BYTES = 300 * 1024;
const content = "app/a-boy-named-ethan/content";

const archive = process.argv[2];
if (!archive) {
  console.error("Usage: npm run media -- <path to ethan-archive>");
  process.exit(1);
}

const media = JSON.parse(
  await readFile(path.join(content, "media.json"), "utf8"),
);
await rm("public/ethan", { recursive: true, force: true });
await rm("public/ethan-preview", { recursive: true, force: true });

const manifests = { ethan: {}, "ethan-preview": {} };
const totals = { ethan: 0, "ethan-preview": 0 };
const large = [];

for (const [id, entry] of Object.entries(media)) {
  const { source, crop, chapter, approved, creator, lossless } = entry;
  const root = approved === true ? "ethan" : "ethan-preview";
  const directory = path.join("public", root, chapter);
  await mkdir(directory, { recursive: true });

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
      .webp({ quality: 84, lossless: lossless === true })
      .toBuffer();
    // Hashed names: the deploy marks non-HTML files immutable for a year.
    const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
    const name = `${id}-${target}.${hash}.webp`;
    await writeFile(path.join(directory, name), data);
    sources.push({ src: `/${root}/${chapter}/${name}`, width: target });
    totals[root] += data.length;
    if (data.length > LARGE_BYTES) large.push(`${name} (${kb(data.length)})`);
  }
  manifests[root][id] = {
    width,
    height,
    sources,
    source,
    sourceSha256: createHash("sha256").update(input).digest("hex"),
    creator,
  };
}

function kb(bytes) {
  return `${Math.round(bytes / 1024)} KB`;
}

const json = (value) => `${JSON.stringify(value, undefined, 2)}\n`;
await writeFile(path.join(content, "published.json"), json(manifests.ethan));
await mkdir("public/ethan-preview", { recursive: true });
await writeFile(
  "public/ethan-preview/manifest.json",
  json(manifests["ethan-preview"]),
);

console.log(`Publication (public/ethan): ${kb(totals.ethan)}`);
console.log(`Preview only (not committed): ${kb(totals["ethan-preview"])}`);
console.log(`Over ${kb(LARGE_BYTES)}: ${large.join(", ") || "none"}`);
