# Qudus Lawal — Personal Portfolio

> I build software for a world beyond the screen.

A personal portfolio exploring the intersection of software
engineering, human experiences and applied AI.

Designed and developed with an emphasis on editorial
storytelling, accessible interactions, maintainable architecture
and performance-conscious engineering.

## Project objectives

- Present professional work through meaningful engineering stories.
- Demonstrate frontend, backend integration and applied AI capabilities.
- Build reusable and maintainable software components.
- Apply accessibility and responsive design principles.
- Practise structured testing, debugging and software delivery.
- Respect intellectual property and project confidentiality.

## Technology stack

- Next.js — App Router
- React
- TypeScript
- Tailwind CSS
- Motion
- Lucide React
- React Icons
- Yarn
- ESLint

## Features

- Responsive editorial design system.
- Persistent mobile navigation.
- Accessible navigation and interactive elements.
- Scroll-triggered animations.
- Reduced-motion support.
- Alternating project showcase layouts.
- Expandable engineering case studies.
- Categorised technical capabilities.
- Independently expandable skill panels.
- Direct professional contact links.
- Confidentiality-aware project presentation.

## Architecture

```text
app/
  globals.css
  layout.tsx
  page.tsx
  icon.svg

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

public/
  images/
    projects/

utils/
  date.ts
```

The application separates project content, presentation,
layout and shared utilities.

Server Components are used where client-side interactivity
is unnecessary. Client-side behaviour is introduced for
specific interactive features.

Project information is maintained in a typed data model,
allowing reusable components to render different projects
without duplicating presentation logic.

## Engineering decisions

### Accessibility

Semantic HTML, descriptive accessible names, keyboard
navigation, visible focus indicators and reduced-motion
preferences guide interactive component development.

Native HTML disclosure elements are used for expandable
content where additional JavaScript state is unnecessary.

### Performance

The architecture prioritises static prerendering, selective
client-side interactivity and reusable components.

Next.js Image is used to support responsive image delivery
and image optimization where appropriate.

Performance is evaluated using Lighthouse and Chrome DevTools.

### Design system

The visual identity combines warm neutral surfaces, indigo
accents, editorial typography and reusable design tokens.

The design system prioritises consistency, readability and
responsive behaviour.

### Security and confidentiality

Proprietary source code, confidential information and
restricted organisational data are not included in this
repository.

Project imagery is limited to approved screenshots,
publicly shareable material and clearly labelled
conceptual illustrations.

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

## Testing and quality assurance

Development has included manual verification of:

- Functional behaviour.
- Acceptance criteria.
- Responsive breakpoint boundaries.
- Regression scenarios.
- Keyboard navigation.
- Screen reader behaviour.
- Reduced-motion preferences.
- Layout stability and performance.

Automated end-to-end testing and comprehensive release
verification are planned before deployment.

## Development status

The core homepage is implemented.

Project imagery, final visual refinement, release testing
and production deployment are in progress.

## Development approach

This portfolio is developed through an AI-assisted,
hands-on engineering workflow.

Architectural decisions, implementation, debugging and
verification are approached as opportunities to strengthen
practical software engineering knowledge.

## Author

Qudus Adebola Lawal

- [GitHub](https://github.com/AbuMahir980)
- [LinkedIn](https://www.linkedin.com/in/qudus-lawal-7277ab267/)

## Copyright and usage

Copyright © 2026 Qudus Adebola Lawal.

This repository is publicly available for professional
review and demonstration. No general open-source licence
is granted to the original portfolio code or content.

Third-party dependencies and project assets remain subject
to their respective licences and ownership rights.
