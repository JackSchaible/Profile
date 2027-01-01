export default function ChapterHeading({
  number,
  title,
  period,
  project,
}: {
  number: number;
  title: string;
  period: string;
  project: string;
}): React.ReactElement {
  return (
    <header className="chapter-heading prose">
      <p className="caps">Chapter {number}</p>
      <h2 id={`chapter-${number}-title`}>{title}</h2>
      <dl className="caps">
        <div>
          <dt>Period</dt>
          <dd>{period}</dd>
        </div>
        <div>
          <dt>Project</dt>
          <dd>{project}</dd>
        </div>
      </dl>
    </header>
  );
}
