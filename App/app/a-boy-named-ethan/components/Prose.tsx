import Inline from "../../components/Inline";

export default function Prose({
  heading,
  paragraphs,
}: {
  heading?: string;
  paragraphs: string[];
}): React.ReactElement {
  return (
    <div className="prose">
      {heading ? <h3>{heading}</h3> : undefined}
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          <Inline text={paragraph} />
        </p>
      ))}
    </div>
  );
}
