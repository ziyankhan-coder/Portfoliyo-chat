import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/content/portfolio";

export default function ProjectPreview({ project }: {
  project: Pick<Project, "slug" | "title" | "theme" | "media">;
}) {
  const media = project.media[0];
  const audit = project.slug === "fair-tours";
  const destination = `/projects/${project.slug}${audit ? "#audit" : ""}`;
  const action = audit ? "View website audit" : "View project details";

  return (
    <Link className={`project-preview project-preview--${project.theme}`} href={destination}
      aria-label={`${action}: ${project.title}`} data-reveal data-loop
      style={{ "--source-width": `${media.width}px` } as CSSProperties}>
      <figure>
        <div className={`project-preview-stage ${project.theme}`}>
          <div className="preview-image-wrap">
            <Image className="preview-image" src={media.src} alt={media.alt}
              width={media.width} height={media.height} unoptimized />
          </div>
        </div>
        <figcaption className="preview-caption">
          <span>{media.caption}</span>
          <span className="preview-destination">{action}<span className="preview-arrow"><ArrowUpRight size={19} strokeWidth={1.65}/></span></span>
        </figcaption>
      </figure>
    </Link>
  );
}
