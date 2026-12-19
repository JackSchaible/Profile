import Link from "next/link";
import ArchiveList from "./components/ArchiveList";
import HashOpener from "./components/HashOpener";
import PageShell from "./components/PageShell";
import ContactSection from "./components/ContactSection";
import RecentProjects from "./components/RecentProjects";
import ShootingSchedule from "./components/ShootingSchedule";
import StoryList from "./components/StoryList";
import { GITHUB_URL, HIGHLIGHTS } from "./content/site";
import { projectsByGroup } from "./content/projects";

export default function Home(): React.ReactElement {
  return (
    <>
      <PageShell>
        <div className="wrap">
          <section className="hero" aria-labelledby="intro">
            <div>
              <div className="meta">
                Senior software engineer <span aria-hidden="true" />
                13+ years <span aria-hidden="true" />
                Edmonton, AB
              </div>
              <h1 id="intro">
                I build tools for
                <br />
                people who
                <br />
                <em>make things.</em>
              </h1>
              <p className="intro">
                At LAIKA, I helped turn a hallway full of sticky notes into a
                scheduling tool for stop-motion films. If you stick around for
                the credits of <i>Wildwood</i>, I’m near the very end. These
                days at CGI, I share technical leadership on a platform other
                teams build on, and I help build the spec-driven AI tooling our
                developers use.
              </p>
              <div className="actions">
                <a href="#work" className="primary">
                  See my work{" "}
                  <span className="arr" aria-hidden="true">
                    ↓
                  </span>
                </a>
                <a
                  className="small-link"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub{" "}
                  <span className="arr" aria-hidden="true">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <ul className="glance" aria-label="At a glance">
                {HIGHLIGHTS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>
                      <b>{item.label}</b>
                      <span>{item.detail}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ShootingSchedule />
          </section>

          <section id="work" className="work" aria-labelledby="work-heading">
            <div className="whead">
              <h2 id="work-heading">Selected work</h2>
              <nav aria-label="More work">
                <Link className="small-link caps" href="/projects">
                  All projects <span aria-hidden="true">→</span>
                </Link>
                <a className="small-link caps" href="#archive">
                  More work <span aria-hidden="true">↓</span>
                </a>
              </nav>
            </div>
            <StoryList projects={projectsByGroup("selected")} />
          </section>

          <section
            id="projects"
            className="projects"
            aria-labelledby="projects-heading"
          >
            <h2 id="projects-heading">On my own time</h2>
            <RecentProjects projects={projectsByGroup("recent")} />
          </section>

          <section
            id="archive"
            className="archive"
            aria-labelledby="archive-heading"
          >
            <h2 id="archive-heading">More work</h2>
            <ArchiveList projects={projectsByGroup("archive")} />
          </section>
        </div>
        <ContactSection />
      </PageShell>
      <HashOpener />
    </>
  );
}
