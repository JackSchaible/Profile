import type { Chapter } from "../content";

export default function ChapterHeading({
  chapter: { id, number, title, period, project },
}: {
  chapter: Chapter;
}): React.ReactElement {
  return (
    <header className="chapter-heading prose">
      <p className="caps">Chapter {number}</p>
      <h2 id={`${id}-title`}>{title}</h2>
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
