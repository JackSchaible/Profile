import Image from "next/image";
import type { Project } from "../content/projects";
import FringeTicket from "./FringeTicket";
import ProjectBody from "./ProjectBody";

function Art({ project }: { project: Project }): React.ReactElement {
  if (project.art === "mouen") {
    return (
      <div className="art mouen">
        <Image
          src="/img/mouen-red-panda.jpg"
          alt="Mouen, a red panda in a forest at dusk, watching a glowing light."
          width={1024}
          height={1024}
          sizes="(max-width: 760px) 90vw, 560px"
        />
      </div>
    );
  }
  return <FringeTicket />;
}

/** The two recent independent projects, each with its own artwork. */
export default function RecentProjects({
  projects,
}: {
  projects: Project[];
}): React.ReactElement {
  return (
    <div className="pair">
      {projects.map((project) => (
        <article key={project.id} id={project.id}>
          <Art project={project} />
          <h3>{project.title}</h3>
          {project.status ? (
            <p className={`status status-${project.status}`}>
              {project.status === "live" ? "Live app" : "In development"}
            </p>
          ) : undefined}
          <ProjectBody project={project} />
        </article>
      ))}
    </div>
  );
}
