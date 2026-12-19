import type { Metadata } from "next";
import ContactSection from "../components/ContactSection";
import PageShell from "../components/PageShell";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Jack Schaible on LinkedIn or GitHub.",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function Contact(): React.ReactElement {
  return (
    <PageShell>
      <ContactSection />
    </PageShell>
  );
}
