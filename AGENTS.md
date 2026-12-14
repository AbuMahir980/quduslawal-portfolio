# Portfolio Engineering Guidelines

## Project purpose

This repository contains the personal portfolio of
Qudus Adebola Lawal.

The project demonstrates software engineering capabilities
through editorial design, project storytelling, accessible
interactions and maintainable architecture.

## Technical environment

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- Motion
- Yarn Classic
- ESLint

Use the existing package manager and preserve the lockfile.

Do not introduce dependencies without a clear technical reason.

## Architecture

- Prefer Server Components where practical.
- Introduce Client Components only when required.
- Keep project content separate from presentation.
- Use reusable components and existing design tokens.
- Preserve the responsibilities of layout, section,
  UI and utility modules.
- Avoid unnecessary abstractions and duplicated logic.

## Design principles

- Maintain the established editorial visual identity.
- Preserve the ivory, charcoal, indigo and coral palette.
- Use mobile-first responsive layouts.
- Prioritise content hierarchy and readability.
- Use progressive disclosure to manage information density.
- Avoid unnecessary animations and visual clutter.
- Respect reduced-motion preferences.

## Accessibility

- Prefer semantic HTML and native interactive elements.
- Provide meaningful accessible names.
- Preserve visible keyboard focus indicators.
- Ensure interactive components support keyboard navigation.
- Avoid keyboard and scroll traps.
- Ensure content remains readable at narrow viewport widths
  and increased text sizes.
- Use ARIA only where necessary.

## Navigation

This portfolio currently uses a single-page architecture.

Prefer native fragment navigation for homepage sections.

Preserve mobile navigation behaviour, automatic menu
closure and sticky header functionality.

Review navigation architecture if additional routes
are introduced.

## Project content

- Do not invent professional achievements or numerical results.
- Distinguish employment, project collaboration, coursework
  and technical assessments.
- Clearly identify development-stage projects.
- Distinguish screenshots from conceptual illustrations.
- Do not misrepresent foundational knowledge as professional
  production experience.

## Security and confidentiality

- Never introduce credentials, secrets or private data.
- Never include proprietary source code without permission.
- Do not expose confidential organisational information.
- Use approved project imagery only.
- Clearly distinguish actual functionality from simulations.
- Review dependency changes for security implications.

## Development workflow

1. Understand the requirement.
2. Review the existing implementation.
3. Identify appropriate changes and trade-offs.
4. Implement the smallest maintainable solution.
5. Test affected behaviour and regression scenarios.
6. Run lint and production build.
7. Document important decisions and limitations.

## Quality gates

Run:

```bash
yarn lint
yarn build
```

Do not disable lint rules or TypeScript checks merely
to bypass implementation errors.

Test relevant responsive layouts and accessible interactions.

Run existing automated tests where available.

Do not claim successful testing without actual evidence.

## Git workflow

- Keep commits focused and descriptive.
- Review staged changes before committing.
- Do not commit generated build output.
- Do not commit personal editor settings.
- Do not commit secrets or restricted assets.
- Do not push or deploy without explicit authorisation.

## AI-assisted engineering

AI agents support implementation, debugging and review.

They should explain unfamiliar concepts and important
engineering decisions, allowing the project owner to
understand and maintain the implementation independently.

Distinguish proposed, implemented, tested and deployed
functionality in all reports.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
