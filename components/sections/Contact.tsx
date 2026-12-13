import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border"
    >
      <Container className="py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            04 / Contact
          </p>
        </Reveal>

        <div className="mt-10 rounded-3xl bg-primary-soft p-6 sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal className="space-y-6">
              <div className="flex items-center gap-3">
                <span
                  className="size-2.5 shrink-0 rounded-full bg-green-600"
                  aria-hidden="true"
                />

                <p className="text-sm text-muted">
                  Open to engineering opportunities
                </p>
              </div>

              <h2
                id="contact-heading"
                className="text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-7xl"
              >
                What&apos;s worth{" "}

                <span className="block font-serif font-normal italic text-primary">
                  building next?
                </span>
              </h2>

              <p className="max-w-xl leading-relaxed text-muted sm:text-lg">
                I&apos;m interested in meaningful
                problems, thoughtful teams and
                opportunities to build software that
                makes a difference.
              </p>
            </Reveal>

            <div className="space-y-6">
              <a
                href="mailto:lawalqudus980@gmail.com"
                className="flex min-h-14 items-center justify-between gap-4 rounded-lg bg-primary px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-indicator"
              >
                <span className="flex items-center gap-3">
                  <Mail size={20} aria-hidden="true" />
                  Send me an email
                </span>

                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/qudus-lawal-7277ab267/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-between gap-4 rounded-lg border border-foreground px-5 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-white focus-indicator"
              >
                <span className="flex items-center gap-3">
                  <FaLinkedin
                    size={20}
                    aria-hidden="true"
                  />

                  Connect on LinkedIn
                </span>

                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                />

                <span className="sr-only">
                  (opens in a new tab)
                </span>
              </a>

              <div className="border-t border-primary/20 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin
                    size={20}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <div className="space-y-1 text-sm text-muted">
                    <p>Based in Nigeria.</p>
                    <p>Open to global opportunities.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
