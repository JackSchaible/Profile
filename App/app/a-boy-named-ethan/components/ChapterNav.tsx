"use client";

import { useEffect, useRef, useState } from "react";
import type { Chapter } from "../content";

/** A section becomes current once its top passes this far down the viewport. */
const THRESHOLD = 0.35;

function label({ number, title }: Chapter): string {
  return number === undefined ? title : `${number}. ${title}`;
}

function useActiveChapter(chapters: Chapter[]): string {
  const [active, setActive] = useState(chapters[0]?.id ?? "");

  useEffect(() => {
    const update = (): void => {
      const line = window.innerHeight * THRESHOLD;
      const passed = chapters.filter((chapter): boolean => {
        const top = document
          .querySelector(`#${chapter.id}`)
          ?.getBoundingClientRect().top;
        return top !== undefined && top <= line;
      });
      setActive((passed.at(-1) ?? chapters[0])?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return (): void => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapters]);

  return active;
}

/** Sticky chapter index: a row on wide screens, a disclosure on phones. */
export default function ChapterNav({
  chapters,
}: {
  chapters: Chapter[];
}): React.ReactElement {
  const active = useActiveChapter(chapters);
  const selector = useRef<HTMLDetailsElement>(null);
  const current = chapters.find((chapter) => chapter.id === active);

  const list = (
    <ol>
      {chapters.map((chapter) => (
        <li key={chapter.id}>
          <a
            href={`#${chapter.id}`}
            aria-current={chapter.id === active ? "location" : undefined}
            onClick={() => selector.current?.removeAttribute("open")}
          >
            {label(chapter)}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav className="chapter-nav caps" aria-label="Chapters">
      <div className="wrap">
        <div className="chapter-row">{list}</div>
        <details
          ref={selector}
          className="chapter-select"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              selector.current?.removeAttribute("open");
              selector.current?.querySelector("summary")?.focus();
            }
          }}
        >
          <summary>{current ? label(current) : "Chapters"}</summary>
          {list}
        </details>
      </div>
    </nav>
  );
}
