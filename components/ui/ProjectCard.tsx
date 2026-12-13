import Image from "next/image";
import {
  ArrowUpRight,
  Plus,
  Minus,
  ShieldCheck,
} from "lucide-react";
import type { Project } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  const {
    id,
    number,
    name,
    category,
    role,
    headline,
    description,
    contributions,
    technologies,
    status,
    website,
    repository,
    packageUrl,
    images,
    confidentialityNote,
  } = project;

  const isReversed = index % 2 !== 0;

  const coverImage = images?.[0];

  const showMobileComposition =
    id === "tripwise-ai" && (images?.length ?? 0) >= 2;

  const links = [
    {
      label: "Visit website",
      href: website,
    },
    {
      label: "Source code",
      href: repository,
    },
    {
      label: "npm package",
      href: packageUrl,
    },
  ].filter((link) => Boolean(link.href));

  return (
    <Reveal
      direction={isReversed ? "right" : "left"}
      className="min-w-0"
    >
      <article
        aria-labelledby={`project-${id}`}
        className="grid min-w-0 items-start gap-8 border-b border-border py-12 md:grid-cols-2 md:items-center md:gap-12 lg:gap-20 lg:py-20"
      >
        {/* Project visual */}
        <div
          className={`min-w-0 ${
            isReversed ? "md:order-2" : "md:order-1"
          }`}
        >
          {coverImage ? (
            <figure className="min-w-0">
              {showMobileComposition ? (
                /* TripWise AI mobile composition */
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-primary-soft">

                  {/* Decorative background */}
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 aspect-square w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10"
                  />

                  {/* Mobile screen images */}
                  {images?.slice(0, 2).map((image, imageIndex) => (
                    <div
                      key={image.src}
                      className={`absolute h-[82%] w-[28.3%] -translate-y-1/2 overflow-hidden rounded-xl border border-foreground/10 bg-surface shadow-xl ${
                        imageIndex === 0
                          ? "left-[21%] top-[47%] -rotate-6"
                          : "right-[21%] top-[53%] z-10 rotate-6"
                      }`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1280px) 170px, (min-width: 768px) 14vw, 29vw"
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                /* Standard project image */
                <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border bg-surface">
                  <Image
                    src={coverImage.src}
                    alt={coverImage.alt}
                    fill
                    sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 100vw"
                    unoptimized={coverImage.src.endsWith(".svg")}
                    className="object-contain"
                  />
                </div>
              )}

              {/* Image caption */}
              <figcaption className="mt-4 text-xs leading-relaxed text-muted">
                {showMobileComposition
                  ? "TripWise AI — mobile interface previews, welcome screen and Explore screen."
                  : `${
                      coverImage.kind === "illustration"
                        ? "Conceptual illustration — "
                        : ""
                    }${coverImage.caption}`}
              </figcaption>
            </figure>
          ) : (
            /* Fallback when no project image is available */
            <div
              className={`relative flex aspect-4/3 flex-col justify-between overflow-hidden rounded-2xl border border-border p-6 sm:p-8 lg:p-10 ${
                isReversed
                  ? "bg-accent-soft"
                  : "bg-primary-soft"
              }`}
            >
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
                Selected work / {number}
              </span>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -right-4 select-none font-serif text-[15rem] leading-none text-primary/10 sm:text-[18rem]"
              >
                {number}
              </span>

              <div className="relative z-10">
                <p className="max-w-md font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  {name}
                </p>

                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
                  {category}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Project narrative */}
        <div
          className={`min-w-0 ${
            isReversed ? "md:order-1" : "md:order-2"
          }`}
        >
          {/* Project identification */}
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            {number} / {category}
          </p>

          <h3
            id={`project-${id}`}
            className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
          >
            {name}
          </h3>

          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted">
            {role}
          </p>

          {/* Development status */}
          {status === "unreleased" && (
            <p className="mt-3 inline-flex rounded-md bg-primary-soft px-3 py-1.5 text-xs font-medium text-primary">
              Development-stage project
            </p>
          )}

          {/* Project headline */}
          <p className="mt-8 font-serif text-2xl leading-snug text-foreground sm:text-3xl">
            {headline}
          </p>

          {/* Project description */}
          <p className="mt-5 text-base leading-relaxed text-muted">
            {description}
          </p>

          {/* Technologies */}
          <ul
            aria-label={`Technologies used in ${name}`}
            className="mt-6 flex flex-wrap gap-2"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="max-w-full rounded-full border border-border px-3 py-1.5 text-xs leading-relaxed wrap-break-word text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>

          {/* Engineering details */}
          <details className="group mt-6 border-y border-border">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-semibold text-primary focus-indicator [&::-webkit-details-marker]:hidden">
              <span>
                <span className="group-open:hidden">
                  Explore engineering details
                </span>

                <span className="hidden group-open:inline">
                  Hide engineering details
                </span>

                <span className="sr-only">
                  {" "}for {name}
                </span>
              </span>

              <Plus
                size={18}
                strokeWidth={1.5}
                className="shrink-0 group-open:hidden"
                aria-hidden="true"
              />

              <Minus
                size={18}
                strokeWidth={1.5}
                className="hidden shrink-0 group-open:block"
                aria-hidden="true"
              />
            </summary>

            <div className="space-y-6 pb-6">

              {/* Engineering contributions */}
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  Engineering contributions
                </h4>

                <ul className="mt-4 space-y-3">
                  {contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                      />

                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Confidentiality notice */}
              {confidentialityNote && (
                <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
                  <ShieldCheck
                    size={18}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <div>
                    <h4 className="text-xs font-semibold text-foreground">
                      Project confidentiality
                    </h4>

                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {confidentialityNote}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </details>

          {/* Public project links */}
          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              {links.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary transition-colors hover:text-foreground focus-indicator"
                >
                  {label}

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />

                  <span className="sr-only">
                    {" "}for {name} (opens in a new tab)
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}
