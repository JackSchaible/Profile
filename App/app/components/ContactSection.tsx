import { GITHUB_URL, LINKEDIN_URL } from "../content/site";

export default function ContactSection(): React.ReactElement {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div>
          <h2 id="contact-heading">Get in touch</h2>
          <p>
            Want to talk about production tools, developer experience, or a
            project you’re working on? Send me a note on LinkedIn.
          </p>
        </div>
        <div className="social">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
