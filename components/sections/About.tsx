import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const principles = [
  {
    number: "01",
    title: "Human-centred engineering",
    description: "Start with people, understand the problem, then build the solution.",
  },
  {
    number: "02",
    title: "Systems thinking",
    description: "Understand how interfaces, data and services work together."
  },
  {
    number: "03",
    title: "Continuous learning",
    description: "Stay curious, challenge assumptions and improve through practice.",
  },
]

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border"
    >
      <Container className="py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            01 / About me
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2
              id="about-heading"
              className="text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              The screen is only one part of{" "}
              <span className="font-serif font-normal italic text-primary">
                the story.
              </span>
            </h2>
          </Reveal>

          <Reveal className="space-y-6 text-base leading-relaxed text-muted sm:text-lg">
            <p className="text-xl font-semibold text-foreground">
              I&apos;m interested in what happens beyond the interface.
            </p>

            <p>
              My experience in frontend engineering has shaped
              how I approach software, while my work with
              backend systems and applied AI continues to
              broaden that perspective.
            </p>

            <p>
              I approach engineering as both a technical and
              human problem.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
          {principles.map(({ number, title, description }) => (
            <Reveal key={number} className="space-y-3">
              <p className="font-mono text-xs text-primary">
                {number}
              </p>

              <h3 className="text-lg font-semibold">
                {title}
              </h3>

              <p className="text-sm leading-relaxed text-muted">
                {description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
