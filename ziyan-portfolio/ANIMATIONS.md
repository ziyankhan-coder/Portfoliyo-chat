# Animation architecture — version 2

## Shared rules
Server-rendered HTML is immediately available. Native browser scrolling remains the sole scroll source. Motion handles the menu and GSAP handles scroll-linked effects. CSS handles only independent nested elements. The default respects system reduced motion; the header’s Motion on/off toggle independently overrides this. Disabling motion restores native scrolling, static media and final statistics.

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

CSS loops are enabled only when their parent intersects the viewport. AnimationDirector owns the GSAP ScrollTrigger setup and reverts it on route, breakpoint or preference changes. Font loading refreshes the triggers. The counter’s readable link label always includes its exact final value; visually animated numbers are hidden from assistive technology.

No scroll hijacking, pinning, WebGL, blocking intro, or video dependencies. New portrait depth uses separate nested layers so the breathing animation does not overwrite the scroll transform. The site remains usable with JS or motion disabled.
