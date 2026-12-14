# Qudus Lawal — Personal Portfolio

> I build software for a world beyond the screen.

A personal portfolio exploring the intersection of software
engineering, human experiences and applied AI.

Designed and developed with an emphasis on editorial
storytelling, accessible interactions, maintainable architecture,
performance-conscious engineering and secure software delivery.

**Live portfolio:** [quduslawal.vercel.app](https://quduslawal.vercel.app)

## Project objectives

- Present professional work through meaningful engineering stories.
- Demonstrate frontend, backend integration and applied AI capabilities.
- Build reusable and maintainable software components.
- Apply accessibility and responsive design principles.
- Practise structured testing, debugging and software delivery.
- Apply application security testing and security hardening.
- Respect intellectual property and project confidentiality.

## Technology stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js App Router |
| Frontend | React, TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion, CSS |
| Icons | Lucide React, React Icons |
| Automated testing | Playwright |
| Accessibility testing | axe-core |
| Code quality | ESLint |
| Security testing | Snyk, Semgrep, OWASP ZAP |
| Performance analysis | Lighthouse, Chrome DevTools |
| Package management | Yarn Classic |
| Version control | Git, GitHub |
| Deployment | Vercel |

## Features

- Responsive editorial design system.
- Sticky mobile navigation.
- Accessible navigation and interactive elements.
- Scroll-triggered animations.
- Reduced-motion support.
- Alternating project showcase layouts.
- Expandable engineering case studies.
- Categorised technical capabilities.
- Independently expandable skill panels.
- Direct professional contact links.
- Confidentiality-aware project presentation.
- HTTP security headers and Content Security Policy.
- Search engine metadata, canonical URL and sitemap.
- HTTPS enforcement and permanent domain redirects.

## Architecture

```text
app/
  globals.css
  layout.tsx
  page.tsx
  icon.svg
  robots.ts
  sitemap.ts

components/
  layout/
    Navbar.tsx
    MobileMenu.tsx
    Footer.tsx

  sections/
    Hero.tsx
    About.tsx
    Work.tsx
    Capabilities.tsx
    Contact.tsx

  ui/
    Container.tsx
    ProjectCard.tsx
    Reveal.tsx

data/
  projects.ts
  site.ts

public/
  images/
    projects/

utils/
  date.ts

tests/
  portfolio.spec.ts
  accessibility.spec.ts
  navigation.spec.ts

next.config.ts
playwright.config.ts
eslint.config.mjs
AGENTS.md
```

The application separates project content, presentation,
layout, site configuration and shared utilities.

Server Components are used where client-side interactivity
is unnecessary. Client-side behaviour is introduced for
specific interactive features.

Project information is maintained in a typed data model,
allowing reusable components to render different projects
without duplicating presentation logic.

A shared site configuration provides a consistent production
URL for metadata, search engine discovery and project links.

## Engineering decisions

### Accessibility

Semantic HTML, descriptive accessible names, keyboard
navigation, visible focus indicators and reduced-motion
preferences guide interactive component development.

Native HTML disclosure elements are used for expandable
content where additional JavaScript state is unnecessary.

Accessibility is evaluated through manual verification,
keyboard interaction tests, Lighthouse and axe-core.

Automated accessibility results do not establish complete
WCAG compliance.

### Performance

The architecture prioritises static prerendering, selective
client-side interactivity and reusable components.

Next.js Image supports responsive image delivery and image
optimization where appropriate.

Cache Components and partial prerendering capabilities are
used within the application's rendering configuration.

Performance is evaluated using Lighthouse and Chrome DevTools.

### Design system

The visual identity combines warm neutral surfaces, indigo
accents, coral highlights, editorial typography and reusable
design tokens.

The design system prioritises consistency, readability and
responsive behaviour.

### Security and confidentiality

The application uses the following HTTP security protections:

- Content-Security-Policy.
- X-Content-Type-Options.
- X-Frame-Options.
- Referrer-Policy.
- Permissions-Policy.
- Cross-Origin-Opener-Policy.
- Strict-Transport-Security, provided by the hosting platform.

Framework identification through the X-Powered-By header
has been disabled.

Security testing includes software composition analysis,
static application security testing and passive dynamic
application security testing.

Project presentation is intended to respect confidentiality,
intellectual property and third-party ownership rights.

Conceptual illustrations and reconstructed interfaces are
distinguished from original application screenshots.

## Getting started

### Prerequisites

- Node.js 24
- Yarn Classic 1.x

### Installation

```bash
git clone https://github.com/AbuMahir980/quduslawal-portfolio.git

cd quduslawal-portfolio

yarn install --frozen-lockfile
```

### Development

```bash
yarn dev
```

Open http://localhost:3000.

### Code quality

```bash
yarn lint
```

### Production build

```bash
yarn build
```

### Run the production build

```bash
yarn start
```

## Automated testing

The automated test suite uses Playwright and axe-core.

### Install the test browser

```bash
yarn playwright install chromium
```

### Test locally

Start the application in production mode:

```bash
yarn build
yarn start
```

In a separate terminal:

```bash
yarn test:e2e
```

### Test the deployed application

```bash
PLAYWRIGHT_BASE_URL=https://quduslawal.vercel.app yarn test:e2e
```

### View the test report

```bash
yarn test:report
```

### Responsive test configurations

| Configuration | Viewport |
| --- | --- |
| Desktop | 1440 × 900 |
| Tablet | 768 × 1024 |
| Mobile | 375 × 812 |
| Small mobile | 320 × 568 |

### Automated test results

Recorded on December 14, 2026, against the local production
build with Content Security Policy enabled.

| Test category | Passed | Total |
| --- | ---: | ---: |
| Functional | 32 | 32 |
| Accessibility | 12 | 12 |
| Navigation | 16 | 16 |
| **Total** | **60** | **60** |

The suite contains 15 test cases executed across four
Chromium viewport configurations.

The tests cover:

- Homepage rendering and major sections.
- Project card rendering.
- Project image loading.
- Expandable project details.
- Independent capability panels.
- Keyboard interactions.
- Navigation and mobile menu behaviour.
- Direct fragment navigation.
- Responsive layout overflow.
- Automated accessibility checks.

Normal-motion behaviour and additional browser compatibility
require separate verification.

## Application security assessment

Security assessments were conducted on December 14, 2026.

| Methodology | Tool | Recorded result |
| --- | --- | --- |
| Production dependency analysis | Snyk | 0 findings |
| Development dependency analysis | Snyk | 1 high, 4 medium |
| Static application security testing | Semgrep | 0 findings |
| Passive dynamic security testing | OWASP ZAP | 64 passed, 4 warning categories, 0 failures |
| Initial sensitive information review | Git | No matches |
| HTTP security header verification | cURL | 6 application headers verified |
| Production HSTS verification | cURL | Verified |

Semgrep executed 213 applicable rules across 29 files.

The OWASP ZAP baseline scan discovered 86 URLs and performed
passive security analysis against the local production build.

### Security limitations

- Five development dependency findings remain unresolved.
- The Content Security Policy permits inline scripts and styles
  for compatibility with the current rendering architecture.
- Full cross-origin isolation is not enabled.
- Trusted Types enforcement has not been implemented.
- The ZAP baseline scan is not a comprehensive penetration test.
- The initial sensitive information review does not cover the
  entire Git history.
- Community SAST rules provide limited coverage of possible
  vulnerabilities.

The absence of findings within a particular scan does not
guarantee the absence of security vulnerabilities.

## Performance assessment

Local production-build Lighthouse assessments were recorded
on December 14, 2026, using Lighthouse 13.5.0.

| Category | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 90 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

### Performance metrics

| Metric | Desktop | Mobile |
| --- | ---: | ---: |
| First Contentful Paint | 0.3s | 0.9s |
| Largest Contentful Paint | 0.8s | 3.5s |
| Total Blocking Time | 0ms | 120ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 0.3s | 0.9s |

Mobile Largest Contentful Paint, unused JavaScript and
image delivery remain opportunities for optimization.

These measurements represent controlled laboratory tests,
not real-user performance data or a guarantee of future
Lighthouse scores.

## Deployment

The application is hosted on Vercel's Hobby plan.

Primary production URL:

https://quduslawal.vercel.app

The original deployment domain redirects permanently to the
primary production URL.

| Verification | Recorded result |
| --- | --- |
| Primary HTTPS endpoint | HTTP 200 |
| Original domain redirect | HTTP 308 |
| HTTP to HTTPS redirect | HTTP 308 |
| Production security headers | Verified |
| HSTS | Verified |
| Vercel caching | Cache HIT observed |

The GitHub main branch is connected to Vercel for deployment.

Final regression and performance assessments of the latest
deployed revision remain part of production verification.

## Development status

The core portfolio is implemented and deployed.

Local functional, accessibility, responsive, navigation,
performance and application security assessments have been
conducted.

Production verification and ongoing maintenance include:

- Regression testing of deployed revisions.
- Verification of canonical metadata and search engine discovery.
- Performance monitoring and optimization.
- Dependency vulnerability remediation.
- Additional browser and accessibility testing.
- Continued review of project confidentiality and asset permissions.

## Development approach

This portfolio is developed through an AI-assisted,
hands-on engineering workflow.

Architectural decisions, implementation, debugging, testing,
security analysis and deployment are approached as
opportunities to strengthen practical software engineering
knowledge.

The repository's AGENTS.md file defines engineering guidelines,
quality gates, confidentiality requirements and expectations
for AI-assisted development.

## Author

Qudus Adebola Lawal

- [Portfolio](https://quduslawal.vercel.app)
- [GitHub](https://github.com/AbuMahir980)
- [LinkedIn](https://www.linkedin.com/in/qudus-lawal-7277ab267/)

## Copyright and usage

Copyright © 2026 Qudus Adebola Lawal.

This repository is publicly available for professional
review and demonstration. No general open-source licence
is granted to the original portfolio code or content.

Third-party dependencies and project assets remain subject
to their respective licences and ownership rights.
