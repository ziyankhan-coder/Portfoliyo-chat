import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/portfolio";
import ProjectPreview from "./ProjectPreview";

export default function ProjectGallery() {
  return (
    <section className="chapter work-chapter work-gallery-v3" id="projects" data-theme="dark">
      <div className="container">
        <div className="section-kicker"><span>Featured projects</span><span>Client work · Engineering · AI</span></div>
        <h2 className="display section-heading gallery-heading" data-gallery-heading data-loop>
          <span className="gallery-heading-mask"><span data-heading-line>Selected <em className="gallery-ink">work.</em></span></span>
        </h2>
        <div className="project-list">
          {projects.map(project => (
            <article key={project.slug} className="project-item">
              <div className="project-heading" data-reveal>
                <div><p className="label">{project.category}</p><h3>{project.title}</h3></div>
                <Link className="case-link" href={`/projects/${project.slug}`}>
                  View case study <span><ArrowUpRight size={22} strokeWidth={1.6}/></span>
                </Link>
              </div>
              <ProjectPreview project={{ slug: project.slug, title: project.title, theme: project.theme, media: project.media }}/>
              <div className="project-meta" data-reveal>
                <p>{project.description}</p>
                <div className="project-details">
                  {project.evidence && <span className="evidence">{project.evidence}</span>}
                  <div className="tag-row">{project.stack.slice(0, 4).map(s => <span key={s} className="tag">{s}</span>)}</div>
                  {project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="project-external">{link.label}<ArrowUpRight size={16} strokeWidth={1.7}/></a>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
