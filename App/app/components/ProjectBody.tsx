import type { Project } from "../content/projects";
import Inline from "./Inline";
import ProjectLinks from "./ProjectLinks";

/** The prose, notes, stack and links for one project. Shared by every layout. */
export default function ProjectBody({
  project,
  showHeadings = true,
}: {
  project: Project;
  showHeadings?: boolean;
}): React.ReactElement {
  return (
    <>
      {project.sections.map((section, index) => (
        <div key={section.heading ?? index} id={section.id}>
          {showHeadings && section.heading ? (
            <h3>{section.heading}</h3>
          ) : undefined}
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <Inline text={paragraph} />
            </p>
          ))}
        </div>
      ))}
      {project.links ? <ProjectLinks links={project.links} /> : undefined}
      {project.stack ? (
        <p className="side">Built with {project.stack.join(", ")}.</p>
      ) : undefined}
      {project.notes?.map((note) => (
        <p key={note} className="side">
          <Inline text={note} />
        </p>
      ))}
    </>
  );
}
