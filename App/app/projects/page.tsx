import type { Metadata } from "next";
import ArchiveList from "../components/ArchiveList";
import ContactSection from "../components/ContactSection";
import HashOpener from "../components/HashOpener";
import PageShell from "../components/PageShell";
import RecentProjects from "../components/RecentProjects";
import StoryList from "../components/StoryList";
import { projectsByGroup } from "../content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Film production scheduling at LAIKA, developer tooling and AI workflows at CGI, and independent projects like Mouen and FringeQuest.",
  alternates: { canonical: "/projects" },
};

export default function Projects(): React.ReactElement {
  return (
    <>
      <PageShell>
        <div className="wrap">
          <div className="page-head">
            <div className="meta">All projects</div>
            <h1>
              Things I’ve <em>built.</em>
            </h1>
            <p className="intro">
              Film production tools, developer experience at CGI, and a couple
              of projects I work on in my own time. Each one has its own link,
              so feel free to share the one you’re curious about.
            </p>
          </div>
          <section className="work" aria-labelledby="selected-heading">
            <div className="whead">
              <h2 id="selected-heading">Selected work</h2>
            </div>
            <StoryList projects={projectsByGroup("selected")} open />
          </section>
          <section className="projects" aria-labelledby="recent-heading">
            <h2 id="recent-heading">On my own time</h2>
            <RecentProjects projects={projectsByGroup("recent")} />
          </section>
          <section className="archive" aria-labelledby="archive-heading">
            <h2 id="archive-heading">More work</h2>
            <ArchiveList projects={projectsByGroup("archive")} open />
          </section>
        </div>
        <ContactSection />
      </PageShell>
      <HashOpener />
    </>
  );
}
