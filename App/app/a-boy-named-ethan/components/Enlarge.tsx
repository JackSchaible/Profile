"use client";

import { useRef, useState } from "react";
import type { Media } from "../lib/media";
import MediaImage from "./MediaImage";

/** An image that opens in a modal dialog. <dialog> supplies focus and Escape. */
export default function Enlarge({
  media,
  sizes,
  eager = false,
}: {
  media: Media;
  sizes: string;
  eager?: boolean;
}): React.ReactElement {
  const dialog = useRef<HTMLDialogElement>(null);
  const [actualSize, setActualSize] = useState(false);
  const full = media.files?.sources.at(-1);

  if (!full) {
    return <MediaImage media={media} sizes={sizes} />;
  }

  return (
    <>
      <button
        type="button"
        className="enlarge"
        onClick={() => dialog.current?.showModal()}
      >
        <MediaImage media={media} sizes={sizes} eager={eager} />
        <span className="sr-only"> Enlarge image</span>
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={media.alt}
        onClose={() => setActualSize(false)}
      >
        <div className="lightbox-bar">
          <button
            type="button"
            aria-pressed={actualSize}
            onClick={() => setActualSize(!actualSize)}
          >
            Actual size
          </button>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        <div className={actualSize ? "lightbox-view actual" : "lightbox-view"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={full.src} alt={media.alt} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}
