import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../components/PageShell";
import { GITHUB_URL } from "../content/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "I’m not running a blog right now. Here’s where to find my work instead.",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function Blog(): React.ReactElement {
  return (
    <PageShell>
      <div className="wrap">
        <div className="page-head">
          <div className="meta">Blog</div>
          <h1>
            No blog <em>(yet).</em>
          </h1>
          <p className="intro">
            I’m not writing one right now. If you followed an old link, the
            closest things are my selected work and what I’m building on GitHub.
          </p>
          <div className="actions">
            <Link href="/#work" className="primary">
              See my work{" "}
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
        </div>
      </div>
    </PageShell>
  );
}
