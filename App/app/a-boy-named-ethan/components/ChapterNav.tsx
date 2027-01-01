export default function ChapterNav({
  chapters,
}: {
  chapters: { id: string; label: string }[];
}): React.ReactElement {
  return (
    <nav className="chapter-nav caps" aria-label="Chapters">
      <ol className="wrap">
        {chapters.map((chapter) => (
          <li key={chapter.id}>
            <a href={`#${chapter.id}`}>{chapter.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
