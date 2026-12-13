import {
  Layers,
  Workflow,
  BrainCircuit,
  ShieldCheck,
  Plus,
  Minus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type SkillGroup = {
  title: string;
  skills: string[];
};

type Capability = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  context: string;
  surface: string;
  skillGroups: SkillGroup[];
};

const capabilities: Capability[] = [
  {
    number: "01",
    icon: Layers,
    title: "Frontend engineering",

    surface: "bg-primary-soft",

    description:
      "Turning complex requirements into intuitive, accessible and reliable digital experiences.",

    context:
      "Experience developed through professional engineering work, project collaborations and independent development.",

    skillGroups: [
      {
        title: "Languages",
        skills: [
          "JavaScript",
          "TypeScript",
          "HTML",
          "CSS",
        ],
      },
      {
        title: "Frameworks and libraries",
        skills: [
          "React",
          "Next.js",
          "React Native",
          "Expo",
          "React Router",
        ],
      },
      {
        title: "State management",
        skills: [
          "Redux Toolkit",
          "TanStack Query",
          "Zustand",
          "Context API",
        ],
      },
      {
        title: "UI engineering",
        skills: [
          "Tailwind CSS",
          "Ant Design",
          "Chakra UI",
          "shadcn/ui",
          "Bootstrap",
          "Motion",
        ],
      },
      {
        title: "Data visualization and geospatial interfaces",
        skills: [
          "MapLibre GL",
          "GeoJSON",
          "Recharts",
        ],
      },
      {
        title: "Accessibility and design",
        skills: [
          "Semantic HTML",
          "ARIA",
          "Responsive design",
          "Design systems",
        ],
      },
      {
        title: "Development tooling",
        skills: [
          "Vite",
          "npm",
          "Yarn",
          "pnpm",
        ],
      },
    ],
  },

  {
    number: "02",
    icon: Workflow,
    title: "Backend & integration",

    surface: "bg-accent-soft",

    description:
      "Connecting interfaces, services and data to support meaningful business workflows.",

    context:
      "Practical experience with backend development, authentication, APIs and third-party integrations, supported by ongoing backend engineering studies.",

    skillGroups: [
      {
        title: "Backend development",
        skills: [
          "Node.js",
          "Express",
        ],
      },
      {
        title: "Databases",
        skills: [
          "MySQL",
          "SQL",
        ],
      },
      {
        title: "API engineering",
        skills: [
          "REST APIs",
          "Axios",
        ],
      },
      {
        title: "Authentication and authorization",
        skills: [
          "JWT",
          "OTP",
          "Token refresh",
          "Role-based access control",
        ],
      },
      {
        title: "System integrations",
        skills: [
          "Paystack",
          "SendGrid",
          "Google Sheets",
        ],
      },
      {
        title: "API testing",
        skills: [
          "Postman",
          "Bruno",
        ],
      },
      {
        title: "Foundational knowledge",
        skills: [
          "MongoDB",
        ],
      },
      {
        title: "Developing capabilities",
        skills: [
          "Docker",
          "Python",
          "Backend architecture",
        ],
      },
    ],
  },

  {
    number: "03",
    icon: BrainCircuit,
    title: "Applied AI & automation",

    surface: "bg-accent-soft/50",

    description:
      "Exploring how intelligent systems, software integrations and structured evaluation can solve practical problems.",

    context:
      "Practical experience developed through the TSG Labs Forward-Deployed Engineering technical assessment, Peer AI and AI-assisted project collaborations.",

    skillGroups: [
      {
        title: "AI integration",
        skills: [
          "Model Context Protocol (MCP)",
          "Tool calling",
          "Structured inputs and outputs",
          "External service integration",
        ],
      },
      {
        title: "AI evaluation",
        skills: [
          "Evaluation rubrics",
          "Defect detection",
          "AI output evaluation",
        ],
      },
      {
        title: "Workflow engineering",
        skills: [
          "Requirements analysis",
          "Business process automation",
          "Human oversight",
        ],
      },
      {
        title: "AI-assisted engineering",
        skills: [
          "Acceptance criteria",
          "Implementation review",
          "AI-assisted development",
        ],
      },
      {
        title: "Developing capabilities",
        skills: [
          "LLM integration",
          "Agent orchestration",
          "Agent evaluation",
          "AI application security",
        ],
      },
    ],
  },

  {
    number: "04",
    icon: ShieldCheck,
    title: "Application security & quality",

    surface: "bg-primary-soft/50",

    description:
      "Looking beyond whether software works to how reliably, securely and consistently it works.",

    context:
      "Knowledge developed through IBM Application Security for Developers and DevOps training, professional projects and hands-on software quality exercises.",

    skillGroups: [
      {
        title: "Security testing — coursework and labs",
        skills: [
          "SAST",
          "DAST",
          "SCA",
          "IAST",
        ],
      },
      {
        title: "Security tooling — coursework and labs",
        skills: [
          "SonarQube",
          "Snyk",
          "OWASP ZAP",
          "Nmap",
          "HashiCorp Vault",
          "OpenSSL",
        ],
      },
      {
        title: "Security fundamentals",
        skills: [
          "Identity and access management",
          "Least privilege",
          "TLS",
          "OWASP Top 10",
        ],
      },
      {
        title: "AI security awareness",
        skills: [
          "OWASP Top 10 for LLM Applications",
          "MITRE ATLAS",
        ],
      },
      {
        title: "Applied software testing",
        skills: [
          "Acceptance testing",
          "Regression testing",
          "Boundary value analysis",
          "Functional testing",
          "Accessibility testing",
          "Responsive testing",
        ],
      },
      {
        title: "Performance and debugging",
        skills: [
          "Lighthouse",
          "Chrome DevTools",
          "Core Web Vitals",
          "ESLint",
        ],
      },
      {
        title: "Engineering delivery",
        skills: [
          "Git",
          "GitHub",
          "GitHub Actions",
          "Code review",
          "CI/CD fundamentals",
        ],
      },
      {
        title: "Automated testing — knowledge to reinforce",
        skills: [
          "Unit testing",
          "Jest",
          "React Testing Library",
          "End-to-end testing",
          "Playwright",
        ],
      },
    ],
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-border"
    >
      <Container className="py-20 sm:py-28 lg:py-32">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            03 / Capabilities
          </p>
        </Reveal>

        <Reveal className="mt-10 max-w-4xl space-y-6">
          <h2
            id="capabilities-heading"
            className="text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            More than the interface.{" "}

            <span className="block font-serif font-normal italic text-primary">
              Understanding the system.
            </span>
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            My engineering practice extends from what
            people interact with to the systems that make
            those interactions possible.
          </p>
        </Reveal>

        {/* Independent capability cards */}
        <div className="mt-12 grid items-start gap-6 md:grid-cols-2 lg:gap-8">
          {capabilities.map(
            ({
              number,
              icon: Icon,
              title,
              description,
              context,
              surface,
              skillGroups,
            }) => (
              <Reveal
                key={number}
                className="w-full min-w-0 self-start"
              >
                <article
                  aria-labelledby={`capability-${number}`}
                  className={`w-full rounded-2xl border border-border p-6 sm:p-8 lg:p-10 ${surface}`}
                >
                  {/* Capability identification */}
                  <div className="flex items-center justify-between">
                    <div className="flex size-14 items-center justify-center rounded-xl bg-surface/80 text-primary">
                      <Icon
                        size={26}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <span className="font-mono text-xs text-muted">
                      {number}
                    </span>
                  </div>

                  {/* Capability introduction */}
                  <div className="mt-8 md:min-h-32">
                    <h3
                      id={`capability-${number}`}
                      className="text-2xl font-bold tracking-tight"
                    >
                      {title}
                    </h3>

                    <p className="mt-4 leading-relaxed text-muted">
                      {description}
                    </p>
                  </div>

                  {/* Independent accordion */}
                  <details className="group mt-8 border-t border-foreground/15">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-primary focus-indicator [&::-webkit-details-marker]:hidden">
                      <span>
                        <span className="group-open:hidden">
                          Explore skills
                        </span>

                        <span className="hidden group-open:inline">
                          Hide skills
                        </span>

                        <span className="sr-only">
                          {" "}in {title}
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

                    {/* Bounded scrollable content */}
                    <div
                      role="region"
                      aria-label={`${title} skills`}
                      tabIndex={0}
                      className="max-h-[min(24rem,45dvh)] space-y-6 overflow-y-auto rounded-lg bg-surface/40 p-3 pr-4 focus-indicator"
                    >
                      {/* Experience context */}
                      <p className="rounded-lg bg-surface/70 p-4 text-xs leading-relaxed text-muted">
                        {context}
                      </p>

                      {/* Categorized skills */}
                      {skillGroups.map(
                        ({ title: groupTitle, skills }) => (
                          <div
                            key={groupTitle}
                            className="space-y-3"
                          >
                            <h4 className="text-sm font-semibold text-foreground">
                              {groupTitle}
                            </h4>

                            <ul className="flex flex-wrap gap-2">
                              {skills.map((skill) => (
                                <li
                                  key={skill}
                                  className="max-w-full rounded-lg bg-surface/80 px-3 py-1.5 text-xs leading-relaxed wrap-break-word text-muted"
                                >
                                  {skill}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      )}
                    </div>

                    <p className="mt-4 text-xs text-muted">
                      Scroll within the panel to explore
                      additional skills.
                    </p>
                  </details>
                </article>
              </Reveal>
            )
          )}
        </div>
      </Container>
    </section>
  );
}
