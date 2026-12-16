import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { projects } from "@/content/portfolio";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimationDirector from "@/components/AnimationDirector";
import FairToursCaseStudy from "@/components/FairToursCaseStudy";

export const generateStaticParams = () => projects.map(p=>({slug:p.slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;const project=projects.find(p=>p.slug===slug);
  if(!project)return {};
  return {title:project.title,description:project.description,alternates:{canonical:`/projects/${slug}`},openGraph:{title:project.title,description:project.description,images:[project.media[0].src]}};
}
const endpoints=[["Issue collection","/api/v1/bugs/","GET, POST"],["Issue detail","/api/v1/bugs/{id}/","GET, PATCH"],["Dashboard summary","/api/v1/bugs/summary/","GET"]];
const stages=["Open","Triaged","In Progress","Code Review","QA Testing","Closed"];
export default async function CaseStudy({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const project=projects.find(p=>p.slug===slug); if(!project)notFound();
  const next=projects[(projects.indexOf(project)+1)%projects.length];
  return <><a className="skip-link" href="#main">Skip to content</a><Header/>
    <main id="main" className={`case-study${slug === "fair-tours" ? " fair-case" : ""}`}>
      {slug === "fair-tours" ? <FairToursCaseStudy project={project}/> : <>
      <section className="case-hero" data-theme="dark"><div className="container"><Link href="/#projects" className="text-link back-link"><ArrowLeft size={18}/> All projects</Link><p className="label">{project.category}</p><h1 className="display" data-reveal>{project.title}.</h1><p className="case-lead">{project.description}</p><div className="actions">{project.links.map(link=><a key={link.href} href={link.href} className="pill" target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={17}/></a>)}</div>
      <figure className={`case-cover ${project.theme}`}><Image preload unoptimized src={project.media[0].src} alt={project.media[0].alt} width={project.media[0].width} height={project.media[0].height} sizes="90vw"/><figcaption>{project.media[0].caption}</figcaption></figure>
      </div></section>
      <section className="chapter case-content" data-theme="light"><div className="container">
        <div className="case-facts"><div><p className="label">Role</p><p>{project.role}</p></div><div><p className="label">Status</p><p>{project.status}</p>{project.period&&<p>{project.period}</p>}</div><div><p className="label">Stack</p><div className="tag-row">{project.stack.map(skill=><span className="tag" key={skill}>{skill}</span>)}</div></div></div>
        <div className="editorial-copy case-overview"><p className="label">Project overview</p><p className="lead">{project.overview}</p></div>
        {project.sections.map(section=><div className="case-detail" key={section.title}><h2>{section.title}</h2><ul>{section.items.map(item=><li key={item}>{item}</li>)}</ul></div>)}
        {slug==="bugflow"&&<><h2 className="subheading">Issue API endpoints</h2><div className="table-scroll"><table><thead><tr><th>Area</th><th>Endpoint</th><th>Methods</th></tr></thead><tbody>{endpoints.map(r=><tr key={r[0]}><th scope="row">{r[0]}</th><td><code>{r[1]}</code></td><td>{r[2]}</td></tr>)}</tbody></table></div><h2 className="subheading">Defect lifecycle</h2><ol className="lifecycle">{stages.map(stage=><li key={stage}>{stage}</li>)}</ol></>}
        {project.media.slice(1).map(m=><figure className="detail-media" key={m.src}><Image unoptimized src={m.src} alt={m.alt} width={m.width} height={m.height} sizes="90vw"/><figcaption>{m.caption}</figcaption></figure>)}
        <div className="actions case-actions">{project.links.map(link=><a key={link.href} href={link.href} className="pill dark-pill" target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={17}/></a>)}</div>
      </div></section>
      </>}
      <section className="chapter next-project" data-theme="dark"><div className="container"><p className="label">Next project</p><Link href={`/projects/${next.slug}`}><span className="display">{next.title}</span><ArrowUpRight size={56} strokeWidth={1.2}/></Link></div></section>
    </main><Footer/><AnimationDirector/>
  </>
}
