
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Container from "@/components/ui/Container";
import { getCurrentYear } from "@/utils/date";


const contactEmail = "lawalqudus980@gmail.com";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/AbuMahir980",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/qudus-lawal-7277ab267/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${contactEmail}`,
    icon: Mail,
    external: false,
  },
];

export default async function Footer() {

  const currentYear = await getCurrentYear();

  return (
    <footer className="bg-foreground text-white">
      <Container className="py-16 sm:py-20">
        <div className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-primary-soft">
            Have something in mind?
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Good things begin
            <span className="mt-2 block font-serif font-normal italic text-primary-soft">
              with a conversation.
            </span>
          </h2>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-accent focus-indicator-dark"
          >
            Let&apos;s connect
            <ArrowUpRight
              size={20}
              className="text-accent"
              aria-hidden="true"
            />
          </Link>
        </div>

        <nav
          aria-label="Social and contact links"
          className="mt-12 flex flex-wrap gap-6 border-y border-white/15 py-6"
        >
          {socialLinks.map(
            ({ label, href, icon: Icon, external }) => (
              <a
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group inline-flex items-center gap-2.5 text-sm text-zinc-300 transition-colors hover:text-white focus-indicator-dark"
              >
                <Icon
                  size={22}
                  className="text-primary-soft transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />

                {label}

                {external && (
                  <span className="sr-only">
                    (opens in a new tab)
                  </span>
                )}
              </a>
            )
          )}
        </nav>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-400">
            &copy; {currentYear} Qudus Lawal.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 transition-colors hover:text-white focus-indicator-dark"
          >
            Back to top
            <ArrowUp
              size={16}
              className="text-accent"
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
