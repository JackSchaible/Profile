import type { ArtShape } from "../content/schedule";

const INK = "#1b2b35";

function Shape({ shape }: { shape: ArtShape }): React.ReactElement {
  switch (shape.kind) {
    case "path": {
      return <path d={shape.d} />;
    }
    case "ring": {
      return shape.filled ? (
        <circle
          cx={shape.x}
          cy={shape.y}
          r={shape.r}
          fill={INK}
          stroke="none"
        />
      ) : (
        <circle cx={shape.x} cy={shape.y} r={shape.r} />
      );
    }
    case "star": {
      return (
        <path
          transform={`translate(${shape.x} ${shape.y}) scale(${shape.size})`}
          d="M0 -8 Q1 -1 6 0 Q1 1 0 8 Q-1 1 -6 0 Q-1 -1 0 -8Z"
          fill={INK}
          stroke="none"
        />
      );
    }
    case "petal": {
      return (
        <path
          transform={`translate(${shape.x} ${shape.y}) rotate(${shape.angle})`}
          d={shape.d}
        />
      );
    }
    default: {
      return <></>;
    }
  }
}

/** Hand-drawn style sketch for a fictional shot. Decorative: the note's label carries the meaning. */
export default function NoteArt({
  shapes,
}: {
  shapes: ArtShape[];
}): React.ReactElement {
  return (
    <svg
      viewBox="0 0 128 88"
      aria-hidden="true"
      focusable="false"
      className="note-art"
      fill="none"
      stroke={INK}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes.map((shape, index) => (
        <Shape key={index} shape={shape} />
      ))}
    </svg>
  );
}
