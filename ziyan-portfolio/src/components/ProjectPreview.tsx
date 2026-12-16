"use client";

import Image from "next/image";
import { Expand, Minimize2, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/content/portfolio";

const previewLabels: Record<string, string[]> = {
  "fair-tours": ["Redesign", "Original site", "Audit"],
  bugflow: ["Dashboard", "Sprint planning"],
  cinesense: ["Homepage", "Catalog", "Movie details"],
};

export default function ProjectPreview({ project }: {
  project: Pick<Project, "slug" | "title" | "theme" | "media">;
}) {
  const [selected, setSelected] = useState(0);
  const [actualSize, setActualSize] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const captionId = useId();
  const media = project.media[selected];
  const labels = previewLabels[project.slug];
  const dimensions = { "--source-width": `${media.width}px` } as CSSProperties;

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  useEffect(() => {
    if (!viewerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [viewerOpen]);

  function openViewer() {
    if (!dialog.current || dialog.current.open) return;
    setActualSize(false);
    setViewerOpen(true);
    dialog.current.showModal();
  }

  function handleClose() {
    setViewerOpen(false);
  }

  function toggleSize() {
    setActualSize(value => !value);
    scrollArea.current?.scrollTo({ top: 0, left: 0 });
  }

  return (
    <>
      <figure className="project-preview" data-reveal style={dimensions}>
        <div className="preview-toolbar">
          <div className="preview-tabs" role="group" aria-label={`${project.title} screenshots`}>
            {project.media.map((item, index) => (
              <button type="button" key={item.src} aria-pressed={selected === index}
                onClick={() => setSelected(index)}>
                {labels?.[index] ?? `Screenshot ${index + 1}`}
              </button>
            ))}
          </div>
          <button type="button" className="preview-expand" onClick={openViewer}
            aria-label={`View full-size screenshot of ${project.title}`}>
            <Expand size={17} strokeWidth={1.6}/> <span>Full size</span>
          </button>
        </div>
        <div className={`project-preview-stage ${project.theme}`}>
          <button type="button" className="preview-image-button" onClick={openViewer}
            aria-label={`Enlarge screenshot: ${media.alt}`}>
            <Image key={media.src} className="preview-image" src={media.src} alt={media.alt}
              width={media.width} height={media.height} unoptimized />
          </button>
        </div>
        <figcaption className="preview-caption">
          <span aria-live="polite">{media.caption}</span>
          <span className="preview-count" aria-hidden="true">{String(selected + 1).padStart(2, "0")} / {String(project.media.length).padStart(2, "0")}</span>
        </figcaption>
      </figure>

      <dialog className="preview-dialog" ref={dialog} aria-labelledby={titleId}
        aria-describedby={captionId} onClose={handleClose}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        {viewerOpen && (
          <div className="preview-dialog-inner" style={dimensions}>
            <div className="preview-dialog-header">
              <div>
                <h4 id={titleId}>{project.title}</h4>
                <p>{labels?.[selected] ?? "Screenshot"} · {media.width} × {media.height}</p>
              </div>
              <div className="preview-dialog-actions">
                <button type="button" className="preview-expand" onClick={toggleSize} aria-pressed={actualSize}>
                  {actualSize ? <Minimize2 size={17}/> : <Expand size={17}/>}
                  {actualSize ? "Fit to view" : "Actual size"}
                </button>
                <button type="button" className="preview-close" ref={closeButton} aria-label="Close screenshot viewer"
                  onClick={() => dialog.current?.close()}><X size={22} strokeWidth={1.6}/></button>
              </div>
            </div>
            <div className={`preview-full-scroll${actualSize ? " is-actual" : ""}`} ref={scrollArea} tabIndex={0} role="region" aria-label="Screenshot">
              <Image className="preview-full-image" src={media.src} alt={media.alt}
                width={media.width} height={media.height} unoptimized />
            </div>
            <p id={captionId} className="preview-dialog-caption">{media.caption}{actualSize && " Scroll within the image to inspect at its original size."}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
