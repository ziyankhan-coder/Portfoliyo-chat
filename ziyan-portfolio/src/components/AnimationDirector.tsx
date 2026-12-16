"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "./motionPreference";

export default function AnimationDirector() {
  const preference = useMotionPreference();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const loops = Array.from(document.querySelectorAll<HTMLElement>("[data-loop]"));
    const motionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle("loop-active", entry.isIntersecting);
      }
    }, { rootMargin: "16px" });
    loops.forEach(el => motionObserver.observe(el));
    return () => {
      motionObserver.disconnect();
      loops.forEach(el => el.classList.remove("loop-active"));
    };
  }, []);

  // Scope pointer lighting to the two white-chapter surfaces. The native cursor,
  // normal clicks, text selection and scrolling are never intercepted.
  useEffect(() => {
    if (preference === "off") return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    let cleanups: (() => void)[] = [];
    const detach = () => { cleanups.forEach(cleanup => cleanup()); cleanups = []; };
    const attach = () => {
      detach();
      if (!media.matches) return;
      document.querySelectorAll<HTMLElement>("[data-pointer-stage]").forEach(stage => {
        let frame = 0;
        let x = 0;
        let y = 0;
        const reset = () => {
          cancelAnimationFrame(frame);
          frame = 0;
          stage.removeAttribute("data-pointer-active");
          stage.style.removeProperty("--orb-shift-x");
          stage.style.removeProperty("--orb-shift-y");
          stage.style.removeProperty("--orb-tilt-x");
          stage.style.removeProperty("--orb-tilt-y");
        };
        const render = () => {
          frame = 0;
          const bounds = stage.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          const localX = Math.max(0, Math.min(bounds.width, x - bounds.left));
          const localY = Math.max(0, Math.min(bounds.height, y - bounds.top));
          const dx = localX / bounds.width - .5;
          const dy = localY / bounds.height - .5;
          stage.style.setProperty("--pointer-x", `${localX}px`);
          stage.style.setProperty("--pointer-y", `${localY}px`);
          stage.style.setProperty("--orb-shift-x", `${dx * 36}px`);
          stage.style.setProperty("--orb-shift-y", `${dy * 28}px`);
          stage.style.setProperty("--orb-tilt-x", `${-dy * 14}deg`);
          stage.style.setProperty("--orb-tilt-y", `${dx * 18}deg`);
          stage.setAttribute("data-pointer-active", "");
        };
        const move = (event: PointerEvent) => {
          if (event.pointerType === "touch") return;
          x = event.clientX;
          y = event.clientY;
          if (!frame) frame = requestAnimationFrame(render);
        };
        stage.addEventListener("pointermove", move, { passive: true });
        stage.addEventListener("pointerleave", reset);
        window.addEventListener("blur", reset);
        cleanups.push(() => {
          stage.removeEventListener("pointermove", move);
          stage.removeEventListener("pointerleave", reset);
          window.removeEventListener("blur", reset);
          reset();
          stage.style.removeProperty("--pointer-x");
          stage.style.removeProperty("--pointer-y");
        });
      });
    };
    attach();
    media.addEventListener("change", attach);
    return () => { media.removeEventListener("change", attach); detach(); };
  }, [preference]);

  useEffect(() => {
    if (preference === "off") return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    let cancelled = false;

    mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, context => {
      const desktop = Boolean(context.conditions?.desktop);
      // Deliberate entry transitions. Content starts visible without JS.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.72) return;
        gsap.fromTo(el,
          { y: desktop ? 70 : 34, opacity: 0 },
          {
            y: 0, opacity: 1, ease: "power3.out", duration: 0.92,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 93%", once: true }
          });
      });

      // Editorial line-mask reveal with staggered lines.
      gsap.utils.toArray<HTMLElement>(".about-heading, [data-white-heading]").forEach(heading => {
        const lines = heading.querySelectorAll("[data-heading-line]");
        if (!lines.length || heading.getBoundingClientRect().top < window.innerHeight * 0.3) return;
        gsap.fromTo(lines, { yPercent: 108 }, {
          yPercent: 0, duration: 1.12, ease: "power4.out", stagger: 0.15, clearProps: "transform",
          scrollTrigger: { trigger: heading, start: "top 94%", once: true }
        });
      });

      // Dark chapters: individual letter masks and separate text-column entrances.
      gsap.utils.toArray<HTMLElement>("[data-dark-heading]").forEach(heading => {
        const glyphs = heading.querySelectorAll("[data-dark-glyph]");
        if (!glyphs.length || heading.getBoundingClientRect().top < window.innerHeight * .3) return;
        gsap.fromTo(glyphs, { yPercent: 115, opacity: .35 }, {
          yPercent: 0, opacity: 1, duration: .84, ease: "power3.out",
          stagger: desktop ? .055 : .035, clearProps: "transform,opacity",
          scrollTrigger: { trigger: heading, start: "top 94%", once: true }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-dark-row]").forEach(row => {
        const pieces = row.querySelectorAll("[data-career-piece]");
        if (!pieces.length || row.getBoundingClientRect().top < window.innerHeight * .72) return;
        gsap.fromTo(pieces, { y: desktop ? 28 : 16, opacity: 0 }, {
          y: 0, opacity: 1, duration: .82, stagger: .13, ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: row, start: "top 94%", once: true }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-metric]").forEach((card, index) => {
        const count = card.querySelector<HTMLElement>("[data-count]");
        const visual = count?.querySelector<HTMLElement>("[aria-hidden='true']");
        if (!count || !visual) return;
        const final = count.dataset.countFinal || "";
        const suffix = count.dataset.countSuffix || "";
        const value = Number(count.dataset.count);
        if (!Number.isFinite(value)) return;
        const state = { value: 0 };
        const format = (n: number) => Math.round(n).toLocaleString("en-US") + suffix;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: card, start: "top 95%", once: true },
          delay: (index % 3) * 0.075,
        });
        tl.fromTo(card, { y: desktop ? 38 : 20, opacity: 0.2 }, {
          y: 0, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform,opacity"
        }, 0);
        tl.to(state, {
          value, duration: 1.45, ease: "power2.out",
          onStart: () => { visual.textContent = format(0); },
          onUpdate: () => { visual.textContent = format(state.value); },
          onComplete: () => { visual.textContent = final; },
        }, 0.12);
      });

      const closing = document.querySelector<HTMLElement>("[data-contact-heading]");
      if (closing && closing.getBoundingClientRect().top > window.innerHeight * .85) {
        const words = closing.querySelectorAll("[data-contact-word]");
        gsap.fromTo(words, { yPercent: 110, opacity: .35 }, {
          yPercent: 0, opacity: 1, duration: 1, stagger: .15, ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: closing, start: "top 94%", once: true }
        });
      }

      // Large visible foreground / background separation, with CSS zoom on a nested layer.
      const portrait = document.querySelector<HTMLElement>(".portrait-parallax");
      const hero = document.querySelector<HTMLElement>(".hero-v2");
      if (hero && portrait) {
        gsap.fromTo(portrait, { yPercent: -1 }, {
          yPercent: desktop ? 13 : 5,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.7 }
        });
      }

      const lime = document.querySelector<HTMLElement>(".electric-chapter");
      if (lime) {
        gsap.fromTo(".light-bands", { xPercent: desktop ? -25 : -10 }, {
          xPercent: desktop ? 25 : 10,
          ease: "none",
          scrollTrigger: { trigger: lime, start: "top bottom", end: "bottom top", scrub: 0.65 }
        });
      }

      gsap.utils.toArray<HTMLElement>(".project-frame").forEach(frame => {
        const primary = frame.querySelector<HTMLElement>(".primary-shot");
        if (!primary) return;
        const secondary = frame.querySelector<HTMLElement>(".secondary-shot");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.75 },
        });
        tl.fromTo(primary, { scale: 0.92, y: desktop ? 60 : 18 }, {
          scale: 1.055, y: desktop ? -35 : -12, ease: "none",
        }, 0);
        if (secondary) tl.fromTo(secondary, { y: desktop ? 65 : 22, x: desktop ? 15 : 6 }, {
          y: desktop ? -30 : -12, x: desktop ? -10 : -4, ease: "none"
        }, 0);
      });

      // Restore exact accessible statistics on resize, disabling motion, or route unmount.
      return () => {
        document.querySelectorAll<HTMLElement>("[data-count]").forEach(counter => {
          const child = counter.querySelector("[aria-hidden='true']");
          if (child) child.textContent = counter.dataset.countFinal || "";
        });
      };
    });
    document.fonts.ready.then(() => { if (!cancelled) ScrollTrigger.refresh(); });
    return () => { cancelled = true; mm.revert(); };
  }, [preference]);

  return null;
}
