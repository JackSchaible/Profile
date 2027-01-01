import type { Media } from "../lib/media";
import Enlarge from "./Enlarge";

export interface FigureCaption {
  number?: string;
  text: string;
  date?: string;
  credit?: { label: string; href?: string };
}

export function Caption({
  number,
  text,
  date,
  credit,
}: FigureCaption): React.ReactElement {
  return (
    <figcaption>
      {number ? <span className="fig-number">Fig. {number}</span> : undefined}
      <span>{text}</span>
      {date ? <span className="fig-meta">{date}</span> : undefined}
      {credit ? (
        <span className="fig-meta">
          {credit.href ? (
            <a href={credit.href} target="_blank" rel="noopener noreferrer">
              {credit.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            credit.label
          )}
        </span>
      ) : undefined}
    </figcaption>
  );
}

export default function Figure({
  media,
  sizes = "(max-width: 760px) 88vw, 960px",
  className,
  eager,
  ...caption
}: FigureCaption & {
  media: Media;
  sizes?: string;
  className?: string;
  eager?: boolean;
}): React.ReactElement {
  return (
    <figure className={className ? `fig ${className}` : "fig"}>
      <div className="fig-image">
        <Enlarge media={media} sizes={sizes} eager={eager} />
      </div>
      <Caption {...caption} />
    </figure>
  );
}
