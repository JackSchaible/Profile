import Link from "next/link";
import { NAV_ITEMS } from "../content/site";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader(): React.ReactElement {
  return (
    <header className="wrap site-header">
      <Link className="brand" href="/">
        <span className="mark" aria-hidden="true">
          <i />
        </span>
        Jack Schaible
      </Link>
      <nav className="nav" aria-label="Main">
        {NAV_ITEMS.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
