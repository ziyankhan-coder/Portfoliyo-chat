// Mobile-only motion: native touch scrolling, one-shot visibility entrances,
// and no per-scroll DOM writes. Nothing is hidden before JavaScript runs.
const targets = [
  "[data-reveal]", "[data-metric]", "[data-dark-row]",
  ".about-heading", "[data-white-heading]", "[data-gallery-heading]",
  "[data-dark-heading]", "[data-contact-heading]", "[data-case-heading]",
  ".metrics-heading", ".editorial-copy", ".service-note",
  ".electric-bottom > p", ".electric-bottom > div",
  ".inquiry-intro", ".social-links",
  ".fair-case .fair-cover", ".bug-cover", ".bug-interface-frame",
  ".cine-cover", ".cine-screen", ".next-project > .container",
].join(",");

function sceneFor(element: HTMLElement) {
  if (element.matches("[data-dark-row]")) return "career";
  if (element.matches("[data-metric]")) return "metric";
  if (element.matches(".featured-skills")) return "stack";
  if (element.matches(".project-preview,.bug-cover,.bug-interface-frame,.cine-cover,.cine-screen,.fair-cover")) return "media";
  if (element.matches(".about-heading,[data-white-heading],[data-gallery-heading],[data-case-heading],[data-contact-heading],[data-dark-heading]")) return "heading";
  if (element.matches(".service-row,.skill-row,.about-topic,.credential")) return "row";
  return "card";
}

export function installMobileMotion() {
  if (typeof IntersectionObserver === "undefined") return;
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(targets));
  // Animate a parent scene OR its children, not both. This prevents nested
  // transforms from muddying a short phone-screen entrance.
  const elements = nodes.filter(element => !element.parentElement?.closest(targets));
  const animated = new Set<HTMLElement>();
  const counts = new Map<HTMLElement, { frame: number; final: string; visual: HTMLElement }>();
  const viewportHeight = window.innerHeight;
  let stopped = false;

  function countUp(element: HTMLElement) {
    const counter = element.querySelector<HTMLElement>("[data-count]");
    const visual = counter?.querySelector<HTMLElement>("[aria-hidden='true']");
    if (!counter || !visual) return;
    const value = Number(counter.dataset.count);
    const final = counter.dataset.countFinal || visual.textContent || "";
    if (!Number.isFinite(value) || value <= 0 || !final) return;
    const suffix = counter.dataset.countSuffix || "";
    const started = performance.now();
    const duration = 650;
    const state = { frame: 0, final, visual };
    counts.set(counter, state);
    const step = (now: number) => {
      if (stopped) return;
      const fraction = Math.min(1, (now - started) / duration);
      const done = fraction >= 1;
      // Start near the final value to avoid flashing misleading zero metrics.
      const amount = Math.round(value * (.55 + .45 * (1 - (1 - fraction) ** 3)));
      visual.textContent = done ? final : amount.toLocaleString("en-US") + suffix;
      if (!done) state.frame = requestAnimationFrame(step);
      else counts.delete(counter);
    };
    state.frame = requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || stopped) continue;
      const element = entry.target as HTMLElement;
      observer.unobserve(element);
      // Do not move a focused control or content reached by direct navigation.
      if (element.contains(document.activeElement)) continue;
      const kind = sceneFor(element);
      element.dataset.mobileEnter = kind;
      animated.add(element);
      if (kind === "metric") countUp(element);
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });

  elements.forEach(element => {
    const rect = element.getBoundingClientRect();
    // The first viewport and restored/deep-linked positions stay immediately
    // readable. Subsequent scenes animate as they enter the reading area.
    if (rect.top >= viewportHeight * .88) observer.observe(element);
  });

  return () => {
    stopped = true;
    observer.disconnect();
    animated.forEach(element => { delete element.dataset.mobileEnter; });
    counts.forEach(({ frame, final, visual }) => {
      cancelAnimationFrame(frame);
      visual.textContent = final;
    });
    counts.clear();
  };
}
