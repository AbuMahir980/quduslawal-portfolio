import { SITE_URL } from "@/data/site";

export type ProjectStatus =
  | "released"
  | "unreleased"
  | "unknown";

export type ProjectVisibility =
  | "public"
  | "restricted"
  | "private";

export type ProjectOwnership =
  | "proprietary"
  | "open-source"
  | "personal";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  kind: "screenshot" | "illustration";
};

export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  role: string;
  headline: string;
  description: string;
  contributions: string[];
  technologies: string[];

  status: ProjectStatus;
  visibility: ProjectVisibility;
  ownership: ProjectOwnership;

  website?: string;
  repository?: string;
  packageUrl?: string;
  images?: ProjectImage[];
  confidentialityNote?: string;
};

export const projects: Project[] = [
  {
    id: "stemmets",
    number: "01",
    name: "STEMMETS",
    category: "Education and commerce",
    role: "Frontend Engineer",

    headline:
      "One parent. Different children. The right learning journey for each.",

    description:
      "A parent-facing learning platform that connects children to age-appropriate courses, making enrolment and payment simpler for families.",

    contributions: [
      "Rebuilt the parent-facing experience from a legacy PHP application using React.",
      "Developed parent-child linking and management workflows.",
      "Applied age-based eligibility and existing-enrolment rules to child selection.",
      "Implemented authentication and OTP verification flows.",
      "Integrated Paystack checkout with pending, successful and failed payment states.",
      "Connected course access to backend payment verification and identified the enrolled child on payment receipts.",
    ],

    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Paystack",
    ],

    status: "unknown",
    visibility: "restricted",
    ownership: "proprietary",

    website: "https://stemmets.com",

    confidentialityNote:
      "Proprietary project. Source code is confidential.",

    images: [
      {
        src: "/images/projects/stemmets/overview.png",
        alt: "STEMMETS learning platform website",
        caption: "STEMMETS website.",
        kind: "screenshot",
      },
    ],
  },

  {
    id: "tripwise-ai",
    number: "02",
    name: "TripWise AI",
    category: "Travel and mobile engineering",
    role: "Software Engineer — Project Collaboration",

    headline:
      "Because travelling doesn't guarantee an internet connection.",

    description:
      "A development-stage travel application exploring how travellers can manage expenses and continue using essential features even when connectivity becomes unreliable.",

    contributions: [
      "Proposed the transition from Flutter to React Native and Expo.",
      "Defined the TypeScript frontend architecture and navigation structure.",
      "Designed offline expense queues, synchronization and retry strategies.",
      "Designed idempotency strategies to prevent duplicate expense submissions.",
      "Reviewed AI-assisted implementations against feature acceptance criteria.",
      "Reviewed currency validation, payment-status handling and application behaviour.",
    ],

    technologies: [
      "React Native",
      "Expo",
      "Expo Router",
      "TypeScript",
      "Paystack",
    ],

    status: "unreleased",
    visibility: "private",
    ownership: "proprietary",

    images: [
      {
        src: "/images/projects/tripwise-ai/welcome.webp",
        alt: "TripWise AI welcome screen featuring Lisbon and account onboarding.",
        caption: "Welcome experience.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/tripwise-ai/explore.webp",
        alt: "TripWise AI destination exploration interface with weather, destination photographs and indicative travel costs.",
        caption: "Reconstructed Explore interface.",
        kind: "illustration",
      },
    ],

    confidentialityNote:
      "Early-stage, unpaid project collaboration. Not publicly released.",
  },

  {
    id: "personal-portfolio",
    number: "03",
    name: "Personal Portfolio",
    category: "Creative web engineering",
    role: "Designer and Software Engineer",

    headline:
      "The engineering behind the experience.",

    description:
      "An exploration of how creative storytelling, accessible interactions and thoughtful software architecture can coexist within a single digital experience.",

    contributions: [
      "Established an editorial design system and reusable component architecture.",
      "Implemented responsive navigation, accessible interactions and reduced-motion support.",
      "Combined native CSS animations with Motion.",
      "Conducted keyboard, screen reader and reduced-motion testing.",
      "Implemented automated functional, navigation and accessibility tests using Playwright and axe-core.",
      "Verified 60 successful automated test executions across four responsive viewport configurations.",
      "Investigated rendering performance using Lighthouse and Chrome DevTools.",
      "Achieved local production-build Lighthouse performance scores of 100 on desktop and 90 on mobile.",
      "Applied software composition analysis, static code analysis and passive dynamic security testing using Snyk, Semgrep and OWASP ZAP.",
      "Implemented HTTP security headers and a Content Security Policy compatible with static rendering.",
      "Deployed the application to Vercel and verified HTTPS enforcement, permanent redirects and production security headers.",
    ],

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Playwright",
      "axe-core",
      "Vercel",
    ],

    status: "released",
    visibility: "public",
    ownership: "personal",

    website: SITE_URL,

    images: [
      {
        src: "/images/projects/personal-portfolio/overview.png",
        alt: "Personal portfolio homepage featuring editorial typography and an ivory and indigo design system",
        caption: "Personal portfolio — desktop experience.",
        kind: "screenshot",
      },
    ],

    repository:
      "https://github.com/AbuMahir980/quduslawal-portfolio",
  },

  {
    id: "zulfah",
    number: "04",
    name: "Zulfah Foundation",
    category: "Digital experience and education",
    role: "Technical Leadership and Creative Direction",

    headline:
      "Making academic excellence impossible to ignore.",

    description:
      "A digital experience built around a simple idea: recognising the achievements of students can inspire others to pursue excellence.",

    contributions: [
      "Contributed original creative direction and storytelling concepts.",
      "Translated the Foundation's educational mission into digital experience ideas.",
      "Helped shape how its purpose and impact could be communicated online.",
      "Contributed to technical direction and development coordination.",
    ],

    technologies: [
      "Web Development",
      "UX Strategy",
      "Digital Storytelling",
      "Technical Leadership",
    ],

    status: "released",
    visibility: "public",
    ownership: "proprietary",

    website: "https://zulfahfoundation.com/",

    confidentialityNote:
      "Proprietary project. Source code is confidential.",

    images: [
      {
        src: "/images/projects/zulfah/overview.png",
        alt: "Zulfah Foundation website promoting educational excellence",
        caption: "Zulfah Foundation's public digital experience.",
        kind: "screenshot",
      },
    ],
  },

  {
    id: "peer-ai",
    number: "05",
    name: "Peer AI",
    category: "Open-source and AI evaluation",
    role: "Creator and Developer",

    headline:
      "Finding out what AI gets wrong, not just what it gets right.",

    description:
      "An open-source engineering project exploring how structured evaluation, deliberate defects and review criteria can help assess the quality of AI-assisted development.",

    contributions: [
      "Developed a structured evaluation framework.",
      "Designed review criteria and evaluation rubrics.",
      "Introduced deliberate defects into practice projects to assess review effectiveness.",
      "Added CI checks connecting review evidence to repository commits.",
      "Published the project as an npm package.",
      "Explored application security and dependency analysis.",
    ],

    technologies: [
      "TypeScript",
      "Node.js",
      "npm",
      "GitHub Actions",
      "AI Evaluation",
    ],

    status: "released",
    visibility: "public",
    ownership: "open-source",

    repository:
      "https://github.com/AbuMahir980/peer-ai",

    packageUrl:
      "https://www.npmjs.com/package/peer-ai",

    images: [
      {
        src: "/images/projects/peer-ai/illustration.svg",
        alt: "Diagram showing practice code, evaluation rubrics, AI-assisted review and defect evaluation.",
        caption:
          "The relationship between structured review criteria, review findings and known defects.",
        kind: "illustration",
      },
    ],
  },

  {
    id: "powerhop",
    number: "06",
    name: "PowerHop",
    category: "Enterprise operational intelligence",
    role: "Frontend Engineer",

    headline:
      "Turning operational readings into something people can act on.",

    description:
      "Internal operational applications that bring telemetry, geospatial information and role-specific workflows together to support technicians, support teams and administrators.",

    contributions: [
      "Developed React and TypeScript operations and telemetry applications.",
      "Built geospatial interfaces and battery performance visualizations.",
      "Implemented server-state caching and polling using TanStack Query.",
      "Enabled users to revisit cached date ranges without unnecessary API requests.",
      "Worked with shared typed API models and authentication handling.",
      "Implemented and tested role-specific workflows before pilot handover.",
    ],

    technologies: [
      "React",
      "TypeScript",
      "TanStack Query",
      "MapLibre GL",
      "Recharts",
      "GeoJSON",
    ],

    images: [
      {
        src: "/images/projects/powerhop/illustration.svg",
        alt: "Conceptual diagram of connected assets, frontend data management, telemetry and operational user roles.",
        caption:
          "An illustrative operational data flow using fictional visual data.",
        kind: "illustration",
      },
    ],

    status: "released",
    visibility: "restricted",
    ownership: "proprietary",

    confidentialityNote:
      "Internal enterprise software. Source code, operational data and application access are restricted.",
  },
];
