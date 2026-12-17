import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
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
          {projects.map(project => {
            const github = project.links.filter(link => new URL(link.href).hostname === "github.com");
            const websites = project.links.filter(link => new URL(link.href).hostname !== "github.com");
            return (
              <article key={project.slug} className="project-item" data-project-theme={project.theme}>
                <div className="project-heading" data-reveal>
                  <div className="project-title"><p className="label">{project.category}</p><h3>{project.title}</h3></div>
                  <div className="project-actions" role="group" aria-label={`${project.title} links`}>
                    {websites.map(link => <a key={link.href} className="project-action project-action-primary" href={link.href} target="_blank" rel="noreferrer">
                      {link.label}<ArrowUpRight size={19} strokeWidth={1.65}/>
                    </a>)}
                    <Link className={`project-action ${websites.length ? "" : "project-action-primary"}`} href={`/projects/${project.slug}`}>
                      {project.slug === "fair-tours" ? "Details & audit" : "Project details"}<ArrowUpRight size={19} strokeWidth={1.65}/>
                    </Link>
                    {github.map(link => <a key={link.href} className="project-action project-action-github" href={link.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} GitHub repository`}>
                      <Github size={18} strokeWidth={1.7}/> GitHub
                    </a>)}
                  </div>
                </div>
                <ProjectPreview project={project}/>
                <div className="project-meta" data-reveal>
                  <div className="project-summary">
                    <h4 className="label">Overview</h4>
                    <p>{project.description}</p>
                    <dl className="project-facts">
                      <div><dt className="label">My role</dt><dd>{project.role}</dd></div>
                      <div><dt className="label">Technologies</dt><dd className="tag-row">{project.stack.slice(0, 4).map(s => <span key={s} className="tag">{s}</span>)}</dd></div>
                    </dl>
                  </div>
                  <div className="project-details">
                    <h4 className="label">{project.galleryEvidence.heading}</h4>
                    <dl className="project-results">
                      {project.galleryEvidence.metrics.map(metric => (
                        <div className="project-result" key={metric.label}>
                          <dt>{metric.label}</dt>
                          <dd className={metric.value.length > 8 ? "result-text" : undefined}>{metric.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {project.galleryEvidence.note && <p className="project-evidence-note">{project.galleryEvidence.note}</p>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
