import type { Project } from "../content/projects";
import ProjectBody from "./ProjectBody";

/** Selected work: one disclosure per project. `open` expands all (used on /projects). */
export default function StoryList({
  projects,
  open = false,
}: {
  projects: Project[];
  open?: boolean;
}): React.ReactElement {
  return (
    <div>
      {projects.map((project) => (
        <details key={project.id} className="story" id={project.id} open={open}>
          <summary>
            <span className="context">
              <span className="company">{project.context}</span>
              <span className="side">{project.category}</span>
            </span>
            <span>
              <span className="name">{project.title}</span>
              <span className="dek">{project.dek}</span>
            </span>
            <span className="plus" aria-hidden="true" />
          </summary>
          <div className="body">
            <ProjectBody project={project} />
          </div>
        </details>
      ))}
    </div>
  );
}
