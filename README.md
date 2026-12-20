# Kshetra Consulting

Kshetra Consulting is a responsive design-assignment website for institutional consulting, systems delivery, research and learning. The project includes the public-facing site, five low-fidelity page templates, architecture and information-architecture documentation, illustrative case studies, and a 24-institution structural audit.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Lucide React icons
- Playwright for browser checks and screenshots

Page content is currently implemented in the App Router as React/TypeScript components. The project does not currently connect to a CMS or enquiry backend.

## Setup and commands

Use a Node.js version compatible with the installed Next.js and npm dependencies.

```bash
npm ci
npm run dev
```

Available commands:

```bash
npm run dev          # local development server
npm run build        # production build
npm start            # serve a production build
npm run lint         # ESLint
npx tsc --noEmit     # TypeScript check
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Institutional homepage |
| `/practices` | Consulting practices |
| `/verticals` | Sector focus areas |
| `/about` | Organisation and approach |
| `/work` | Engagement frameworks and case-study index |
| `/work/district-service-delivery` | Illustrative public-governance case study |
| `/work/msme-transformation` | Illustrative enterprise case study |
| `/insights` | Research and perspectives |
| `/contact` | Enquiry form prototype |
| `/design-system` | Palette, typography, spacing and component examples |
| `/documentation` | Information architecture and user journeys |
| `/wireframes` | Five low-fidelity page templates |
| `/fellowship` | Fellowship and learning pathway concept |
| `/ecosystem` | Ecosystem and partner pathways |
| `/architecture` | Proposed architecture and editorial workflow |
| `/structural-audit` | Benchmark audit dashboard |

The custom not-found page is in `app/not-found.tsx`. Sitemap and robots routes are generated at `/sitemap.xml` and `/robots.txt`.

## Design system

The existing visual language uses forest and charcoal tones, warm terracotta accents, pale neutral surfaces, editorial headings, generous spacing and responsive Tailwind layouts. `app/design-system/page.tsx` documents its palette, type hierarchy, spacing, calls to action, component patterns and accessibility considerations. This README describes the current system; it does not introduce a replacement design.

## Five template descriptions

1. **Institutional Flagship Homepage** — value proposition, practice pillars, sectors, evidence, engagements and inquiry path.
2. **Knowledge & Data Repository** — search and filtering, publication types, detailed reading and related research.
3. **Systems-Change Case Study** — context, bottleneck, diagnostic, intervention and delivery architecture, and proposed outcome measures.
4. **Fellowship/Cohort Portal** — programme introduction, cohort journey, curriculum, people, requirements and expression of interest.
5. **Ecosystem & Partner Hub** — audience entry paths, partner and initiative discovery, updates and contact.

The wireframes are low-fidelity structural studies, not a separate implemented product.

## Structural audit

The audit records 24 benchmark institutions, template mappings, inspected sections, structural observations, adaptation notes, rationale and verification status. Evidence images and the capture manifest are under `public/audit-evidence/`; the dashboard is available at `/structural-audit`. YLAC is marked as manually verified from user-provided homepage text, with a user-supplied screenshot. Samhita’s homepage is text-verified; the listed `/teams` and alternate `/team/` routes returned 404. HTTP errors and manually verified evidence are labelled in the audit rather than presented as successful automated inspection.

## Architecture and editorial workflow

The current implementation uses Next.js App Router pages and React components. Content is authored directly in page components; the structural-audit records are held in a typed data module. There is no configured CMS, content database, form API or server-side publishing workflow.

The `/architecture` page describes a proposed content model and a draft → review → publish → maintain editorial workflow. Markdown/MDX or a headless CMS are future options only; neither is integrated in this project. The documented workflow is a recommendation, not a running service.

## SEO and performance

Root metadata, the generated sitemap and `robots.txt` use `SITE_URL`. Locally, they fall back to `http://localhost:3000`. Set `SITE_URL` to the canonical full origin before a production build or deployment; no production domain is configured in this repository.

The site uses the Next.js App Router and keeps most page content in components. The architecture page outlines static editorial rendering, appropriate public-content caching, responsive media, metadata and real-user monitoring as implementation strategy. No performance measurements or Core Web Vitals results are claimed here.

## Accessibility considerations and known limits

The design system documents semantic hierarchy, contrast, focus and responsive-layout considerations. The contact form associates labels with fields and uses native required, email and minimum-length validation.

The shared mobile navigation component is mounted on all 16 routes. Browser checks tested four cross-route transitions and inspected eight navigation instances, including retained hidden routes. No duplicate IDs were found; each toggle's `aria-controls` resolved to its own navigation element. Escape closed the menu and returned focus to the toggle. Evidence is saved under `public/mobile-nav-verification-2026-12-20/`. These checks cover the tested transitions and do not establish completion of broader responsive QA. Existing Playwright screenshots and result files under `public/final-evidence/` are historical artifacts and should not be treated as current verification without checking their recorded run details. The Structural Audit includes a polite result count and a message when filters return no records.

## Contact form status

The contact form is a frontend prototype with no submission backend or storage. Native empty-field validation was observed and no POST request was issued. The component contains a client-side status message, but Playwright did not confirm that message in this run because the development server's HMR WebSocket failed. Do not use the form as a live submission channel until a backend and privacy-reviewed data handling are implemented.

## Environment variables

| Variable | Purpose | Required |
| --- | --- | --- |
| `SITE_URL` | Canonical site origin used for metadata, sitemap and robots sitemap URL | Set for production; local fallback is `http://localhost:3000` |

No API credentials or third-party integration secrets are currently required by the application.

## Deployment

The project is a standard Next.js application and contains no custom Vercel configuration. A Vercel project can use the standard Next.js build settings. Configure `SITE_URL` to the canonical deployment origin in the hosting environment before building. Run `npm run build` and review the result before release. Deployment and publishing require separate approval.
