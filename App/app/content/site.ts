export const SITE_URL = "https://jackschaible.ca";
export const SITE_NAME = "Jack Schaible";
export const SITE_TITLE =
  "Jack Schaible — Senior Software Engineer in Edmonton";
export const SITE_DESCRIPTION =
  "Jack Schaible is a senior software engineer in Edmonton with 13+ years of experience. Film production software, tools for developers, and independent projects.";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/jack-schaible-352a1631";
export const GITHUB_URL = "https://github.com/JackSchaible";

export interface NavItem {
  label: string;
  href: string;
}

// Blog and résumé are intentionally absent from every navigation surface.
export const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

export interface Highlight {
  label: string;
  detail: string;
  href: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { label: "Feature animation", detail: "LAIKA", href: "#laika" },
  { label: "Shared technical leadership", detail: "CGI", href: "#cgi" },
  {
    label: "AI enablement",
    detail: "Spec-driven development",
    href: "#spec-driven",
  },
];
