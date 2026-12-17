import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Code2,
  Database, Expand, Github, ShieldCheck, Workflow,
} from "lucide-react";
import type { Media, Project } from "@/content/portfolio";
import "../styles/bugflow-case.scss";

const endpoints = [
  { title: "Issue collection", path: "/api/v1/bugs/", methods: ["GET", "POST"], description: "List, filter and report issues." },
  { title: "Issue detail", path: "/api/v1/bugs/{id}/", methods: ["GET", "PATCH"], description: "Retrieve or update a single issue." },
  { title: "Dashboard summary", path: "/api/v1/bugs/summary/", methods: ["GET"], description: "Retrieve counts by status and severity." },
];
const stages = ["Open", "Triaged", "In Progress", "Code Review", "QA Testing", "Closed"];
const milestoneIcons = [Database, ShieldCheck, Workflow];

function CaseHeading({ first, accent, id }: { first: string; accent: string; id?: string }) {
  return (
    <h2 id={id} className="bug-section-title" data-case-heading>
      <span className="bug-heading-mask"><span data-heading-line>{first} <em>{accent}</em></span></span>
    </h2>
  );
}

function RepoLinks({ project }: { project: Project }) {
  return project.links.map(link => (
    <a key={link.href} href={link.href} className="pill bug-primary" target="_blank" rel="noreferrer">
      <Github size={18} strokeWidth={1.8}/>{link.label}<ArrowUpRight size={18} strokeWidth={1.8}/>
    </a>
  ));
}

function Screenshot({ media, title, hero = false }: { media: Media; title: string; hero?: boolean }) {
  return (
    <figure className={hero ? "bug-cover" : "bug-interface-frame"} data-pointer-stage data-loop>
      <span className="bug-frame-glow" aria-hidden="true"/>
      <span className="bug-pointer-light" aria-hidden="true"/>
      <div className="bug-frame-header">
        <span>{title}</span>
        <span>Team development preview</span>
      </div>
      <a href={media.src} target="_blank" rel="noreferrer" className="bug-image-link"
        aria-label={`Open ${title.toLowerCase()} screenshot at original size in a new tab`}>
        <Image src={media.src} alt={media.alt} width={media.width} height={media.height}
          preload={hero} unoptimized sizes="90vw"/>
        <span className="bug-expand" aria-hidden="true"><Expand size={18}/></span>
      </a>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

export default function BugFlowCaseStudy({ project }: { project: Project }) {
  const [dashboard, sprint] = project.media;
  const milestones = project.sections.slice(0, 3);
  const interfaceSection = project.sections[3];

  return (
    <>
      <section className="case-hero bug-hero" data-theme="dark" aria-labelledby="bugflow-title">
        <div className="container">
          <div className="bug-kicker">
            <Link href="/#projects" className="text-link back-link"><ArrowLeft size={18}/> All projects</Link>
            <p className="label">{project.category}</p>
          </div>
          <div className="bug-hero-stage" data-pointer-stage>
            <span className="bug-pointer-light" aria-hidden="true"/>
            <h1 id="bugflow-title" className="display bug-title" data-loop aria-label="BugFlow.">
              <span className="bug-title-mask" aria-hidden="true"><span>Bug</span><em className="bug-ink">Flow.</em></span>
            </h1>
            <div className="bug-hero-intro">
              <p className="case-lead">Engineered the <strong>Django REST backend</strong> for a collaborative defect tracking platform — from secure authentication and role-based permissions to a structured, six-stage workflow.</p>
              <div className="actions bug-hero-actions">
                <RepoLinks project={project}/>
                <a className="pill bug-secondary" href="#engineering">Explore the engineering<ArrowDown size={18}/></a>
              </div>
            </div>
          </div>
          <Screenshot media={dashboard} title="Issue dashboard" hero/>
        </div>
      </section>

      <section className="chapter bug-overview" data-theme="light" aria-labelledby="bug-overview-title">
        <div className="container">
          <dl className="bug-facts" data-reveal>
            <div><dt className="label">My role</dt><dd>{project.role}</dd></div>
            <div><dt className="label">Project status</dt><dd><span className="bug-status-dot" aria-hidden="true"/>{project.status}</dd></div>
            <div><dt className="label">Technology stack</dt><dd className="tag-row">{project.stack.map(skill => <span className="tag" key={skill}>{skill}</span>)}</dd></div>
          </dl>
          <div className="bug-overview-layout">
            <CaseHeading first="Project" accent="overview." id="bug-overview-title"/>
            <p className="bug-overview-copy" data-reveal>{project.overview}</p>
          </div>
          <dl className="bug-metrics">
            {project.galleryEvidence.metrics.map(metric => (
              <div key={metric.label} className="bug-metric" data-metric>
                <dt>{metric.label}</dt>
                <dd data-count={metric.value} data-count-final={metric.value}>
                  <span className="bug-sr-only">{metric.value}</span>
                  <span aria-hidden="true">{metric.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="chapter bug-milestones" data-theme="light" aria-labelledby="bug-milestones-title">
        <div className="container">
          <div className="bug-section-header">
            <CaseHeading first="What I" accent="built." id="bug-milestones-title"/>
            <p data-reveal>My individual backend contributions across the three completed internship milestones.</p>
          </div>
          <div className="bug-milestone-list">
            {milestones.map((section, index) => {
              const Icon = milestoneIcons[index];
              const [week, title] = section.title.split(" — ");
              return (
                <article key={section.title} className="bug-milestone" data-reveal>
                  <div className="bug-milestone-head">
                    <div className="bug-milestone-icon"><Icon size={27} strokeWidth={1.6}/></div>
                    <div><p className="label">{week}</p><h3>{title}</h3></div>
                  </div>
                  <ul className="bug-check-list">
                    {section.items.map(item => <li key={item}><span className="bug-check" aria-hidden="true"><Check size={16} strokeWidth={2}/></span><span>{item}</span></li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="chapter bug-engineering" data-theme="dark" aria-labelledby="engineering">
        <div className="container">
          <div className="bug-section-header bug-engineering-heading" data-pointer-stage>
            <span className="bug-pointer-light" aria-hidden="true"/>
            <CaseHeading first="Under the" accent="hood." id="engineering"/>
            <p data-reveal>REST APIs, access control and backend validation connect issue reporting with team workflows.</p>
          </div>
          <div className="bug-engineering-panel" data-reveal>
            <div className="bug-panel-heading">
              <Code2 size={25} strokeWidth={1.7}/><h3>Issue API endpoints</h3>
            </div>
            <div className="bug-api-list">
              {endpoints.map(endpoint => (
                <article className="bug-api-row" key={endpoint.path}>
                  <div><h4>{endpoint.title}</h4><p>{endpoint.description}</p></div>
                  <code>{endpoint.path}</code>
                  <div className="bug-methods" aria-label={endpoint.methods.join(", ")}>
                    {endpoint.methods.map(method => <span className={`bug-method bug-method-${method.toLowerCase()}`} key={method}>{method}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="bug-engineering-panel bug-flow-panel" data-reveal>
            <div className="bug-panel-heading">
              <Workflow size={25} strokeWidth={1.7}/><h3>Defect lifecycle</h3>
            </div>
            <ol className="bug-lifecycle">
              {stages.map((stage, index) => (
                <li key={stage}>
                  <span className="bug-stage-dot" aria-hidden="true">{index + 1}</span>
                  <span>{stage}</span>
                  {index < stages.length - 1 && <ArrowRight className="bug-stage-arrow" size={16} aria-hidden="true"/>}
                </li>
              ))}
            </ol>
            <p className="bug-validation"><ShieldCheck size={21} strokeWidth={1.7}/> Backend state validation prevents invalid stage skips. Assignment and escalation require project membership checks.</p>
          </div>
        </div>
      </section>

      <section className="chapter bug-interface" data-theme="light" aria-labelledby="bug-interface-title">
        <div className="container">
          <div className="bug-section-header">
            <CaseHeading first="Team" accent="workspace." id="bug-interface-title"/>
            <p data-reveal>The development previews show how the team’s interface presents issue tracking and sprint planning.</p>
          </div>
          <div data-reveal><Screenshot media={sprint} title="Sprint planning"/></div>
          <div className="bug-interface-bottom">
            <h3>{interfaceSection.title}</h3>
            <ul className="bug-check-list">
              {interfaceSection.items.map(item => <li key={item} data-reveal><span className="bug-check" aria-hidden="true"><Check size={16}/></span><span>{item}</span></li>)}
            </ul>
          </div>
          <div className="actions bug-closing-actions" data-reveal>
            <RepoLinks project={project}/>
            <a href="#bug-overview-title" className="pill bug-secondary">Review the overview <ArrowUpRight size={18}/></a>
          </div>
        </div>
      </section>
    </>
  );
}
