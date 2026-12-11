"use client";

import { useState, useRef } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavigationLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  links: NavigationLink[];
}

export default function MobileMenu({ links }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div
      className="md:hidden"
      onKeyDown={handleKeyDown}
    >
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="flex h-11 w-11 items-center justify-center rounded-md text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
      >
        {isOpen ? (
          <X size={26} aria-hidden="true" />
        ) : (
          <Menu size={26} aria-hidden="true" />
        )}
      </button>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full z-50 border-b border-border bg-background px-6 py-6 shadow-sm"
      >
        <div className="flex flex-col gap-6">
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={closeMenu}
              className="text-base font-medium text-muted transition-colors hover:text-primary"
            >
              {label}
            </Link>
          ))}

          <Link
            href="/#contact"
            onClick={closeMenu}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-white"
          >
            Let&apos;s talk
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </div>
  );
}

