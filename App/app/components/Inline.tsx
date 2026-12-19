/** Renders *asterisk-wrapped* text as italics. Content stays plain strings. */
export default function Inline({ text }: { text: string }): React.ReactElement {
  const parts = text.split("*");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <i key={index}>{part}</i> : part,
      )}
    </>
  );
}
