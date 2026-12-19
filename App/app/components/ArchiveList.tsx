import type { Project } from "../content/projects";
import ProjectBody from "./ProjectBody";

/** Compact archive of earlier and smaller work. */
export default function ArchiveList({
  projects,
  open = false,
}: {
  projects: Project[];
  open?: boolean;
}): React.ReactElement {
  return (
    <div>
      {projects.map((project) => (
        <details key={project.id} className="minor" id={project.id} open={open}>
          <summary>
            <span className="name">{project.title}</span>
            <span className="sub">{project.dek}</span>
            <span className="plus" aria-hidden="true" />
          </summary>
          <div className="body">
            <ProjectBody project={project} showHeadings={false} />
          </div>
        </details>
      ))}
    </div>
  );
}
