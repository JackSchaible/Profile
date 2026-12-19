/** Original CSS artwork: a paper festival ticket. Decorative scene with a text alternative. */
export default function FringeTicket(): React.ReactElement {
  return (
    <div
      className="art theatre"
      role="img"
      aria-label="A vintage paper festival ticket for FringeQuest"
    >
      <div className="ticket">
        <div>
          <small>ADMIT ONE</small>
          <strong>FringeQuest</strong>
          <small>EDMONTON &nbsp; ✦ &nbsp; ALBERTA</small>
        </div>
        <span className="stub" />
      </div>
    </div>
  );
}
