"use client";

import { useId, useRef, useState } from "react";
import type { Media } from "../lib/media";
import Enlarge from "./Enlarge";
import { Caption, type FigureCaption } from "./Figure";

export interface Stage extends FigureCaption {
  label: string;
  images: Media[];
}

const STEPS: Partial<Record<string, number>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
};

/** Tabbed stages over one stable image area. */
export default function StageGallery({
  title,
  intro,
  stages,
}: {
  title: string;
  intro?: string;
  stages: Stage[];
}): React.ReactElement {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent): void => {
    const step = STEPS[event.key];
    let next: number;
    if (step !== undefined) {
      next = (active + step + stages.length) % stages.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = stages.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="gallery exhibit" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{title}</h3>
      {intro ? <p className="gallery-intro">{intro}</p> : undefined}
      <div role="tablist" aria-labelledby={`${id}-title`} className="stages">
        {stages.map((stage, index) => (
          <button
            key={stage.label}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
          >
            <span aria-hidden="true">{index + 1}. </span>
            {stage.label}
          </button>
        ))}
      </div>
      {stages.map((stage, index) => (
        <figure
          key={stage.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          className="fig stage"
          hidden={index !== active}
        >
          <div className="stage-area" data-count={stage.images.length}>
            {stage.images.map((media) => (
              <div key={media.alt}>
                <Enlarge media={media} sizes="(max-width: 760px) 88vw, 960px" />
              </div>
            ))}
          </div>
          <Caption {...stage} />
        </figure>
      ))}
    </section>
  );
}
