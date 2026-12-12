import Link from "next/link";

import MobileMenu from "./MobileMenu";
import Container from "@/components/ui/Container";

const navigationLinks = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Contact", href: "/#contact" }

];

export default function Navbar() {
  return (
    <header className="relative border-b border-border bg-background">
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight focus-indicator"
          aria-label="Qudus Lawal - Homepage"
        >
          QL<span className="text-primary">.</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigationLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-muted transition-colors hover:text-primary focus-indicator"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contact"
          className="hidden rounded-full border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white md:inline-flex focus-indicator"
        >
          Let&apos;s talk ↗
        </Link>

        <MobileMenu links={navigationLinks} />
      </Container>
    </header>

  );
}

