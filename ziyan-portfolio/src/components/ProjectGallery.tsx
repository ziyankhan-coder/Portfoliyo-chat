import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/portfolio";
export default function ProjectGallery(){
  return <section className="chapter work-chapter" id="projects" data-theme="dark">
    <div className="container">
      <div className="section-kicker"><span>Featured projects</span><span>Client work · Engineering · AI</span></div>
      <h2 className="display section-heading" data-reveal>Selected <em>work.</em></h2>
      <div className="project-list">
        {projects.map((project,index)=><article key={project.slug} className="project-item">
          <div className="project-heading"><div><p className="label">{project.category}</p><h3>{project.title}</h3></div><Link className="case-link" href={`/projects/${project.slug}`}>View case study <span><ArrowUpRight size={26} strokeWidth={1.4}/></span></Link></div>
          <Link href={`/projects/${project.slug}`} aria-label={`Read ${project.title} case study`} className={`project-frame ${project.theme}`} data-reveal>
            <div className="shot-composition">
              <Image className="primary-shot" src={project.media[0].src} alt={project.media[0].alt} width={project.media[0].width} height={project.media[0].height} sizes="(max-width: 768px) 95vw, 82vw"/>
              {index===1&&<Image className="secondary-shot" src={project.media[1].src} alt={project.media[1].alt} width={project.media[1].width} height={project.media[1].height} sizes="(max-width: 768px) 44vw, 38vw"/>}
            </div>
          </Link>
          <div className="project-meta"><p>{project.description}</p><div><span className="evidence">{project.evidence}</span><div className="tag-row">{project.stack.slice(0,4).map(s=><span key={s} className="tag">{s}</span>)}</div></div></div>
        </article>)}
      </div>
    </div>
  </section>
}
