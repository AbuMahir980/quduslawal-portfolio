import Container from "@/components/ui/Container";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
    >
      <Container className="py-20 sm:py-28 lg:py-36">
        <div className="max-w-4xl space-y-8">
          <div className="flex items-center gap-3 animate-fade-up">
            <span
              className="h-0.5 w-8 shrink-0 bg-primary"
              aria-hidden="true"
            />

            <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              Qudus Adebola Lawal — Software Engineer
            </p>
          </div>

          <h1
            id="hero-heading"
            className="text-5xl font-bold leading-[1.1] tracking-tight text-balance sm:text-6xl lg:text-8xl animate-fade-up [animation-delay:150ms]"
          >
            I build software for a world beyond{" "}
            <span className="block font-serif font-normal italic text-primary">
              the screen.
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg animate-fade-up [animation-delay:300ms]">
            I build thoughtful digital experiences and reliable software that solve real-world problems, combining frontend engineering with backend systems and applied AI.
          </p>

          <div className="flex flex-wrap items-center gap-4 animate-fade-up [animation-delay:450ms]">
            <Link
              href="/#work"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-indicator"
            >
              Explore my work
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <a
              href="https://drive.google.com/file/d/18Xs4ZnGgqFMBY5qwF77V5kXz_e-Zk9rk/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-white focus-indicator"
            >
              Résumé
              <ArrowUpRight size={18} aria-hidden="true" />

              <span className="sr-only">
                (opens in a new tab)
              </span>
            </a>
          </div>

          <div className="flex items-center gap-3 animate-fade-up [animation-delay:600ms]">
            <span
              className="size-2.5 shrink-0 rounded-full bg-green-600"
              aria-hidden="true"
            />

            <p className="text-sm text-muted">
              Based in Nigeria · Open to global opportunities
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}