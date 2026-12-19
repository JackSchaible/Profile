import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { THEME_INIT_SCRIPT, ThemeProvider } from "./providers/ThemeProvider";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "./content/site";

// Fonts are SIL OFL 1.1; licence text ships at /licenses/fonts-OFL.txt and in app/fonts/LICENSES.txt.
const dm = localFont({
  src: [
    { path: "./fonts/DM-400.woff", weight: "400", style: "normal" },
    { path: "./fonts/DM-700.woff", weight: "700", style: "normal" },
  ],
  variable: "--font-dm",
  display: "swap",
});
const fraunces = localFont({
  src: [
    {
      path: "./fonts/Fraunces-italic-400.woff",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
});
const caveat = localFont({
  src: [{ path: "./fonts/Caveat-700.woff", weight: "700", style: "normal" }],
  variable: "--font-caveat",
  display: "swap",
});
const dmMono = localFont({
  src: [{ path: "./fonts/DMMono-400.woff", weight: "400", style: "normal" }],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s — ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_CA",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f6ef" },
    { media: "(prefers-color-scheme: dark)", color: "#161e20" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Senior Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Edmonton",
    addressRegion: "AB",
    addressCountry: "CA",
  },
  sameAs: [LINKEDIN_URL, GITHUB_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactElement {
  return (
    <html
      lang="en-CA"
      className={`${dm.variable} ${fraunces.variable} ${caveat.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body id="top">
        <ThemeProvider>{children}</ThemeProvider>
        <GoogleAnalytics gaId="G-KN0JK39G8S" />
      </body>
    </html>
  );
}
