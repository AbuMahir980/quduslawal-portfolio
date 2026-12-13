import Link from "next/link";

import MobileMenu from "./MobileMenu";
import Container from "@/components/ui/Container";

const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background md:relative md:top-auto md:z-auto">
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight focus-indicator"
          aria-label="QL. — Qudus Lawal homepage"
        >
          QL<span className="text-primary">.</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigationLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-muted transition-colors hover:text-primary focus-indicator"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white md:inline-flex focus-indicator"
        >
          Let&apos;s talk ↗
        </a>

        <MobileMenu links={navigationLinks} />
      </Container>
    </header>

  );
}

