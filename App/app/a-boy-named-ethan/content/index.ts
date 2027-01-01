/**
 * Chapter metadata: drives navigation, anchors and headings. Ids are public
 * URL fragments, so don't change them once published.
 */
export interface Chapter {
  id: string;
  title: string;
  /** Unnumbered sections (the opening) omit this. */
  number?: number;
  period?: string;
  project?: string;
  /** "planned" chapters are listed in development previews only. */
  status: "published" | "planned";
}

export const OPENING_CHAPTER: Chapter = {
  id: "opening",
  title: "Opening",
  status: "published",
};

export const HOMESTEAD_CHAPTER: Chapter = {
  id: "chapter-1",
  number: 1,
  title: "Where it began",
  period: "2020",
  project: "Homestead",
  status: "published",
};

const CHAPTERS: Chapter[] = [OPENING_CHAPTER, HOMESTEAD_CHAPTER];

export function navChapters(): Chapter[] {
  return CHAPTERS.filter(
    (chapter) =>
      chapter.status === "published" || process.env.NODE_ENV !== "production",
  );
}
