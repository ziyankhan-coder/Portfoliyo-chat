# Animation architecture — version 2

## Shared rules
Server-rendered HTML is immediately available. Native browser scrolling remains the sole scroll source. Motion handles the menu and GSAP handles desktop scroll-linked effects. CSS handles only independent nested elements. The default respects system reduced motion; the header’s Motion on/off toggle independently overrides this. Disabling motion restores native scrolling, static media and final statistics.

| Scene | Owner | Timing / behavior |
| --- | --- | --- |
| Hero headline | CSS | staggered line masks |
| Hero copy | CSS | fade and translate, CTA remains usable |
| Hero portrait | CSS + GSAP | 9s breathing scale, 7s amber sweep, 11s border orbit, separate scroll parallax |
| Technology strip | CSS | 25s continuous marquee; static wrap when disabled |
| Scroll indicator | CSS | 2s small vertical bounce |
| About heading | GSAP | one-time masked reveal with 150ms line stagger |
| About accordion | CSS + native details | 450ms content entrance, rotating open/close icon |
| Statistics | GSAP | 720ms card reveal, 1.45s counted values with short stagger |
| Sections / skills / cards | GSAP ScrollTrigger | 920ms one-time entry, 34–70px translation |
| Lime chapter | GSAP ScrollTrigger | larger progress-driven shadow movement |
| Project images | GSAP ScrollTrigger | scrubbed scale and separated primary/secondary image motion |
| Closing headline | GSAP | 950ms masked line reveal |
| Header menu | Motion | quick opacity / small Y transition |
| Hover / focus | CSS | fast visual feedback |

CSS loops are enabled only when their parent intersects the viewport. AnimationDirector owns the desktop GSAP ScrollTrigger setup and mobile observer and reverts them on route, breakpoint or preference changes. Font loading refreshes the triggers. The counter’s readable link label always includes its exact final value; visually animated numbers are hidden from assistive technology.

No scroll hijacking, pinning, WebGL, blocking intro, or video dependencies. New portrait depth uses separate nested layers so the breathing animation does not overwrite the scroll transform. The site remains usable with JS or motion disabled.

## Phone-specific motion (up to 767px)

Mobile retains the existing layout, content and native momentum scrolling. It uses a single IntersectionObserver for short, one-shot scene entrances as cards, heading lines, career rows and screenshots enter the reading area; no scroll event is added and content is never pre-hidden. Number animations last 650ms and restore the exact final value when interrupted. Hover-dependent accents become visible colors, and large moving blends and scrubbed parallax are disabled on smaller screens. The existing portrait breathing and technology rail remain viewport-paused. A native CSS scroll-timeline progress bar appears only in supporting browsers.

The header Motion toggle and OS reduced-motion preference still work, and disabling motion leaves the mobile color and layout treatment intact. Desktop animations remain in their original GSAP branch.

Run `node --test tests/mobile-motion.test.mjs` for the network-free lifecycle and counter tests. With a local site and Playwright browser available, run `PORTFOLIO_URL=http://localhost:3000 python tests/mobile_motion.py` for mobile breakpoints, motion preferences, project routes and desktop isolation.
