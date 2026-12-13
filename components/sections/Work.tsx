import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="overflow-x-clip border-t border-border"
    >
      <Container className="py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            02 / Selected work
          </p>
        </Reveal>

        <Reveal className="mt-10 max-w-4xl space-y-6">
          <h2
            id="work-heading"
            className="text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Different problems.{" "}

            <span className="block font-serif font-normal italic text-primary">
              One engineering mindset.
            </span>
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Behind every interface is a problem worth
            understanding. Here are some of the problems
            I have explored through software.
          </p>
        </Reveal>

        <div className="mt-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
