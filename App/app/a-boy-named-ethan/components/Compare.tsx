import type { Media } from "../lib/media";
import Figure, { type FigureCaption } from "./Figure";

/** Two artefacts at equal weight: side by side, stacked on small screens. */
export default function Compare({
  label,
  items,
}: {
  label: string;
  items: [FigureCaption & { media: Media }, FigureCaption & { media: Media }];
}): React.ReactElement {
  return (
    <section className="compare exhibit" aria-label={label}>
      {items.map((item) => (
        <Figure
          key={item.text}
          {...item}
          sizes="(max-width: 760px) 88vw, 470px"
        />
      ))}
    </section>
  );
}
