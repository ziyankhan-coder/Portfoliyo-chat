# Performance notes

## Optimizations
- Pre-rendered home page and three static case-study routes, plus server-side contact API.
- Local, compressed WebP assets; the public project screenshots were cropped to remove browser chrome and test-account details.
- Next.js image optimization and responsive image sizes. Hero portrait is prioritized; other screenshots use lazy loading.
- Locally hosted fonts, no third-party font request.
- Server-rendered content, narrowly scoped client components, no WebGL or video dependency, static skill-section wordmarks and a CSS technology marquee paused offscreen.
- GSAP transforms/opacity, bounded scroll effects, no long pinning, no duplicate scroll engine.
- Reduced-motion preference is respected.
- No third-party analytics or tracking bundled.

## Version 2 verification
- Animation and layout checks at 320, 390, 768, 1440 and 1920px: live portrait transform changes, all exact final statistics, accordion opening, no document overflow or heading clipping, a functioning motion toggle, no page errors and no failed HTTP requests.
- Reduced-motion starts static; explicitly enabling motion resumes animation. Counters were sampled at multiple times to confirm counting, not just a visual style.

## Verification
- TypeScript type check, ESLint, and Next.js production build passed.
- Chromium smoke test: viewport 1440×900 and 390×844; no document-level horizontal overflow; all three case-study routes rendered; menu open/Escape close; inquiry draft generation; no page errors or failed HTTP responses during smoke test.
- Normal-motion test: header correctly changed to light theme over lime chapter and the scroll shadow layer received a progress-driven transform.
- Screenshot layouts were inspected manually at desktop and mobile sizes. Additional viewport checks at 320, 390, 768, 1440 and 1920px found no horizontal document overflow or headline clipping.

No Lighthouse, real-user INP, LCP, CLS, or 60 FPS measurement was performed. Do not represent the target metrics as measured results. Run Lighthouse/PageSpeed Insights on the final Vercel site with realistic mobile throttling and optimize further based on measured results.

## Deployment limitations
Actual inquiry delivery requires a configured and tested provider endpoint. The previous résumé and private/unapproved project media are not bundled. The edited portrait is a static WebP still animated with nested lightweight CSS transforms and light overlays; no video dependency. The archive contains source and assets, not node_modules, a compiled server, or a deployed preview.
