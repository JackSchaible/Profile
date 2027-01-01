import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import catalogue from "../content/media.json";
import published from "../content/published.json";

export type MediaId = keyof typeof catalogue;

export interface MediaFiles {
  width: number;
  height: number;
  sources: { src: string; width: number }[];
}

export interface Media {
  alt: string;
  /** Absent when the image is neither approved nor built for local preview. */
  files?: MediaFiles;
}

type Manifest = Partial<Record<MediaId, MediaFiles>>;

const previewPath = path.join(
  process.cwd(),
  "public/ethan-preview/manifest.json",
);

/** Server-only: resolved at build time. */
export function getMedia(id: MediaId): Media {
  const preview = existsSync(previewPath)
    ? (JSON.parse(readFileSync(previewPath, "utf8")) as Manifest)
    : {};
  const files = preview[id] ?? (published as Manifest)[id];
  return { alt: catalogue[id].alt, files };
}
