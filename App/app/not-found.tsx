import Link from "next/link";
import PageShell from "./components/PageShell";

export default function NotFound(): React.ReactElement {
  return (
    <PageShell>
      <div className="wrap">
        <div className="page-head">
          <div className="meta">404</div>
          <h1>
            Nothing <em>here.</em>
          </h1>
          <p className="intro">
            That page doesn’t exist, or it moved. The good stuff is on the home
            page.
          </p>
          <div className="actions">
            <Link href="/" className="primary">
              Back home{" "}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="small-link" href="/projects">
              All projects{" "}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
