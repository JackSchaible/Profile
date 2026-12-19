import Link from "next/link";
import { NAV_ITEMS } from "../content/site";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader(): React.ReactElement {
  return (
    <header className="wrap site-header">
      <Link className="brand" href="/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mark" src="/img/me.jpg" alt="" width={32} height={32} />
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
