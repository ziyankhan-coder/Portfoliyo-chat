# Ziyan Khan — Developer Portfolio

An original, editorial portfolio built from the supplied content brief and public project imagery. It follows a charcoal → cream → white → lime → black chapter system, with a portrait-led opening, three dedicated case studies, technical experience, services, skills, education, credentials, achievements, and contact.

## Version 2 — hero, About and motion

- A newly styled cinematic portrait of the supplied person with a dark shirt and amber rim lighting, placed directly in the hero.
- Live portrait lighting and movement, an animated technology strip, stronger scroll-linked project and lime-section movement, and staggered text reveals.
- About now uses an editorial intro card, interactive expandable topics, and the five supplied statistics with animated counters and links. Three listed professional credentials are featured; the additional training remains available under the expandable list.
- A persistent Motion on/off control respects your system setting and can override it. It pauses continuous and scroll animation, restores final counter values and keeps the layout usable.

## BugFlow case study update

The BugFlow route at `/projects/bugflow` now has a dedicated editorial case study:
- Animated lavender-to-blue title, cursor-responsive lighting and original dashboard image.
- Project facts, animated engineering counts, and the three documented internship milestones.
- A responsive API reference and six-stage defect lifecycle.
- Original-size screenshot links and clear labels for mock-mode team previews.
- The shared motion preference and reduced-motion support apply throughout.

The component and scoped styles live in `src/components/BugFlowCaseStudy.tsx` and `src/styles/bugflow-case.scss`. Existing Fair Tours and CineSense case study routes are unchanged.

## CineSense case study update

The CineSense route at `/projects/cinesense` now has a dedicated cinematic case study:
- Animated title, warm red gradient, responsive projector-style lighting and original application screenshots.
- Role, status and stack; animated movie-record count and technical highlights.
- Visual paths for content-based recommendations and Gemini-powered discovery.
- Grouped implementation details and original-size catalog and movie-detail image links.
- Shared motion preference and reduced-motion support, with no additional animation library.

The component and scoped styles live in `src/components/CineSenseCaseStudy.tsx` and `src/styles/cinesense-case.scss`. Existing BugFlow and Fair Tours routes are unchanged.

## Shared footer and contact panel

The footer and bottom-right contact launcher appear across the home and project-detail pages. The footer has a scroll-revealed wordmark, hover/focus effects, useful navigation, direct email and a back-to-top link. The launcher opens a keyboard-accessible contact panel with direct email, copy-email, LinkedIn and inquiry-form actions.

The approved public professional email is stored in `identity.email` in `src/content/portfolio.ts`. No personal phone number is published. The panel does not send messages automatically. It respects the shared motion preference and requires no new dependency.

## Run locally

Requires Node.js 20.9+ (Node 24 was used for the build). After extracting the ZIP, open the inner `ziyan-portfolio` folder in VS Code — the folder containing `package.json`. If your terminal is in the extracted parent folder, first run `cd ziyan-portfolio`.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Technology

- Next.js App Router, TypeScript, React
- Sass/SCSS tokens and global layout styles
- GSAP + ScrollTrigger for coordinated entry, depth and scroll progress
- Motion (the current Framer Motion React package) for the menu
- Lucide icons, locally hosted Inter Variable and Instrument Serif
- Next.js optimized WebP images

Native scrolling is intentional: the later visual brief asks for native touch, trackpad, keyboard and anchor behavior. No Lenis or scroll hijacking is used. WebGL/Three.js/R3F/GLSL are omitted because the requested portrait, project imagery and lime shadows work without them.

## Structure

```
src/app/                   App Router pages, API, SEO, SCSS
src/app/projects/[slug]/    Static case-study routes
src/components/            Header, gallery, animation director, contact, footer
src/content/portfolio.ts    Editable structured content
src/styles/_tokens.scss     Palette and breakpoints
public/images/             Cropped public source screenshots, social image, portrait
```

External project and professional links were preserved as supplied. Review them before production deployment.

## Contact

Without a configured messaging endpoint, the form is in **draft mode**: it validates the fields, prepares a copyable inquiry, and opens the supplied LinkedIn profile. It does not send or pretend to send anything. The approved email in the footer and quick contact panel opens the visitor’s email client independently of the form.

To enable actual delivery:
1. Copy `.env.example` to `.env.local` or add these variables in your hosting provider.
2. Configure `CONTACT_WEBHOOK_URL` to an HTTPS service you control, which accepts the JSON body and confirms successful delivery with a 2xx response. Set `CONTACT_WEBHOOK_TOKEN` if the webhook uses a Bearer token.
3. Rebuild and deploy. Test the entire delivery chain with an actual inquiry.
4. Configure upstream rate limiting / spam protection on your production endpoint. The included server route validates input, limits body size, uses a honeypot and times out the request; this is not a full production spam mitigation service.

Never put credentials in NEXT_PUBLIC_ variables. The site does not ship a secret, email address, or fake API.

## Deploy on Vercel

1. Upload the extracted project (not node_modules or .next) to a Git repository.
2. Import the repository in Vercel and choose the Next.js framework preset.
3. Add contact variables if configured and deploy.
4. Confirm the canonical URL in `src/content/portfolio.ts` matches the actual deployed domain.

The package is source code, not an already published site.

## Edit content

Modify `src/content/portfolio.ts` for identity, URLs, work, case studies, experience, education, skills, and credentials. Replace public image assets and update their dimensions and captions. `resume` is intentionally null until the updated, approved public PDF is available. Supply a URL or public path to enable its links.

Private US-client screenshots and identity, unapproved GA4 reporting, old résumé, and unconfirmed internship start month / official degree designation were excluded as requested. No credential verification URLs were invented. The Fair Tours audit is historical and not a speed improvement claim.

## Browser smoke test

With a production server running, install Python Playwright and its Chromium browser, then run:

```bash
PORTFOLIO_URL=http://localhost:3000 python tests/smoke.py
PORTFOLIO_URL=http://localhost:3000 python tests/motion.py
PORTFOLIO_URL=http://localhost:3000 python tests/bugflow_case.py
PORTFOLIO_URL=http://localhost:3000 python tests/cinesense_case.py
PORTFOLIO_URL=http://localhost:3000 python tests/footer_contact.py
```

An optional CHROMIUM_PATH environment variable can point to a different Chromium binary. Run against a site without CONTACT_WEBHOOK_URL to test draft mode.
