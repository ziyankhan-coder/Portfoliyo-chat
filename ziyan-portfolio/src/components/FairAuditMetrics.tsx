"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "./motionPreference";

const scores = [
  { label: "Performance", value: 91 },
  { label: "Accessibility", value: 100 },
  { label: "Best Practices", value: 92 },
  { label: "SEO", value: 100 },
];

const timings = [
  { label: "First Contentful Paint", value: 0.4 },
  { label: "Largest Contentful Paint", value: 0.9 },
];

export default function FairAuditMetrics() {
  const grid = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const preference = useMotionPreference();

  useEffect(() => {
    const container = grid.current;
    if (!container || preference === "off" || played.current) return;

    const numbers = Array.from(container.querySelectorAll<HTMLElement>("[data-audit-value]"));
    const bars = Array.from(container.querySelectorAll<HTMLElement>("[data-audit-bar]"));
    let frame = 0;
    let start: number | null = null;
    const render = (progress: number) => {
      for (const element of numbers) {
        const value = Number(element.dataset.auditValue);
        const decimals = Number(element.dataset.auditDecimals ?? 0);
        element.textContent = (progress * value).toFixed(decimals);
      }
      for (const bar of bars) {
        bar.style.transform = `scaleX(${progress * Number(bar.dataset.auditBar) / 100})`;
      }
    };
    const tick = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / 1050, 1);
      render(1 - (1 - progress) ** 3);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      played.current = true;
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.12 });
    observer.observe(container);

    // Restore the exact documented results on pause or navigation.
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      render(1);
    };
  }, [preference]);

  return (
    <div ref={grid} className="fair-audit-metrics">
      <dl className="fair-score-grid">
        {scores.map(({ label, value }) => (
          <div key={label} className="fair-score-card" data-pointer-stage>
            <span className="fair-pointer-light" aria-hidden="true"/>
            <dt className="fair-score-label">{label}</dt>
            <dd>
              <span className="fair-visually-hidden">{value}/100</span>
              <span className="fair-score" aria-hidden="true">
                <span data-audit-value={value}>{value}</span><small>/100</small>
              </span>
              <span className="fair-score-track" aria-hidden="true">
                <span data-audit-bar={value} style={{ transform: `scaleX(${value / 100})` }}/>
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <dl className="fair-timing-grid">
        {timings.map(({ label, value }) => (
          <div className="fair-timing-card" key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="fair-visually-hidden">{value} seconds</span>
              <span aria-hidden="true"><span data-audit-value={value} data-audit-decimals="1">{value}</span><small> s</small></span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
