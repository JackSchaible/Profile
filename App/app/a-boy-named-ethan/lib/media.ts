import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import catalogue from "../content/media.json";

export type MediaId = keyof typeof catalogue;

export interface MediaFiles {
  width: number;
  height: number;
  sources: { src: string; width: number }[];
}

export interface Media {
  alt: string;
  /** Absent when derivatives haven't been generated (not yet cleared). */
  files?: MediaFiles;
}

const manifestPath = path.join(
  process.cwd(),
  "public/media/a-boy-named-ethan/manifest.json",
);

/** Server-only: resolved at build time. */
export function getMedia(id: MediaId): Media {
  const manifest = existsSync(manifestPath)
    ? (JSON.parse(readFileSync(manifestPath, "utf8")) as Partial<
        Record<MediaId, MediaFiles>
      >)
    : {};
  return { alt: catalogue[id].alt, files: manifest[id] };
}
