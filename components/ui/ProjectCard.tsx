import type { Project } from "@/data/projects";
import Image from "next/image";
import {
  ArrowUpRight,
  Plus,
  Minus,
  ShieldCheck,
} from "lucide-react";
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

  const links = [
    { label: "Visit website", href: website },
    { label: "Source code", href: repository },
    { label: "npm package", href: packageUrl },
  ];

  return (
    <Reveal
      direction={isReversed ? "right" : "left"}
      className="min-w-0"
    >
      <article
        aria-labelledby={`${id}-heading`}
        className="grid min-w-0 items-start gap-8 border-b border-border py-12 md:grid-cols-2 md:items-center md:gap-12 lg:gap-20 lg:py-20"
      >
        {/* Project visual */}
        <div
          className={`min-w-0 ${
            isReversed ? "md:order-2" : ""
          }`}
        >
          {coverImage ? (
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src={coverImage.src}
                  alt={coverImage.alt}
                  fill
                  sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, 100vw"
                  className="object-contain"
                />
              </div>

              <figcaption className="mt-3 text-xs leading-relaxed text-muted">
                {coverImage.kind === "illustration"
                  ? "Conceptual illustration — "
                  : ""}
                {coverImage.caption}
              </figcaption>
            </figure>
          ) : (
            <div
              className={`relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl border border-border p-6 sm:p-10 ${
                isReversed
                  ? "bg-accent-soft"
                  : "bg-primary-soft"
              }`}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Project / {number}
              </p>

              <span
                aria-hidden="true"
                className="absolute right-4 top-8 select-none font-serif text-[8rem] leading-none text-primary/10 sm:text-[12rem]"
              >
                {number}
              </span>

              <div className="relative space-y-3">
                <p className="break-words text-3xl font-bold tracking-tight sm:text-5xl">
                  {name}
                </p>

                <p className="max-w-xs text-sm text-muted">
                  {category}
                </p>
              </div>

              <p className="relative font-mono text-xs text-muted">
                Project overview
              </p>
            </div>
          )}
        </div>

        {/* Project narrative */}
        <div
          className={`min-w-0 space-y-5 ${
            isReversed ? "md:order-1" : ""
          }`}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            {number} / {category}
          </p>

          <h3
            id={`${id}-heading`}
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {name}
          </h3>

          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            {role}
          </p>

          {status === "unreleased" && (
            <p className="text-xs font-medium text-primary">
              Development-stage project
            </p>
          )}

          <p className="font-serif text-2xl leading-snug text-foreground sm:text-3xl">
            {headline}
          </p>

          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>

          {/* Technology stack */}
          <ul
            aria-label="Technologies and disciplines"
            className="flex flex-wrap gap-2"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>

          {/* Expandable engineering details */}
          <details className="group border-y border-border">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-primary focus-indicator [&::-webkit-details-marker]:hidden">
              <span>
                Explore engineering details

                <span className="sr-only">
                  {" "}for {name}
                </span>
              </span>

              <Plus
                size={18}
                className="shrink-0 group-open:hidden"
                aria-hidden="true"
              />

              <Minus
                size={18}
                className="hidden shrink-0 group-open:block"
                aria-hidden="true"
              />
            </summary>

            <div className="space-y-5 pb-6">
              <h4 className="text-sm font-semibold">
                My contributions
              </h4>

              <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted">
                {contributions.map((contribution) => (
                  <li key={contribution}>
                    {contribution}
                  </li>
                ))}
              </ul>

              {confidentialityNote && (
                <div className="flex items-start gap-3 rounded-lg bg-surface p-4">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <p className="text-xs leading-relaxed text-muted">
                    {confidentialityNote}
                  </p>
                </div>
              )}
            </div>
          </details>

          {/* Available public links */}
          <div className="flex flex-wrap gap-5 empty:hidden">
            {links.map(({ label, href }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-primary hover:underline focus-indicator"
                >
                  {label}

                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                  />

                  <span className="sr-only">
                    {" "}for {name} (opens in a new tab)
                  </span>
                </a>
              ) : null
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
