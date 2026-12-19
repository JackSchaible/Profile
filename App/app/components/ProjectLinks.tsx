import type { ProjectLink } from "../content/projects";

export default function ProjectLinks({
  links,
}: {
  links: ProjectLink[];
}): React.ReactElement {
  return (
    <div className="row-links">
      {links.map((link) => {
        const className = link.kind === "launch" ? "primary" : undefined;
        // On-site links (e.g. /#schedule) stay in this tab and aren't "external".
        if (link.href.startsWith("/")) {
          return (
            <a key={link.href} href={link.href} className={className}>
              {link.label}
            </a>
          );
        }
        return (
          <a
            key={link.href}
            href={link.href}
            className={className}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        );
      })}
    </div>
  );
}
