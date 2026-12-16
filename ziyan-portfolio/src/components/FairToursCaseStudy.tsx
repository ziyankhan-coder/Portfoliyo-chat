import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, Expand } from "lucide-react";
import type { Media, Project } from "@/content/portfolio";
import FairAuditMetrics from "./FairAuditMetrics";

const changes = [
  { area: "Homepage hero", before: "Large video with the services heading below it", after: "Destination carousel with the agency’s name, service summary, and two primary actions" },
  { area: "Service discovery", before: "Visitors could use navigation or scroll to the service section", after: "The homepage hero introduces the services and links directly to them" },
  { area: "Booking and contact", before: "Contact was available through the main navigation", after: "The hero includes Book Now, the header includes Contact Us, and WhatsApp is visible" },
];

function CompareImage({ media, before }: { media: Media; before: boolean }) {
  const phase = before ? "Before" : "After";
  return (
    <figure className={`fair-compare-card ${before ? "fair-before" : "fair-after"}`} data-reveal>
      <div className="fair-compare-header">
        <span className={`fair-phase ${before ? "" : "fair-phase-after"}`}>{phase}</span>
        <span>{before ? "Original homepage" : "Redesigned homepage"}</span>
      </div>
      <a href={media.src} target="_blank" rel="noreferrer" className="fair-compare-image"
        aria-label={`Open ${phase.toLowerCase()} screenshot at original size in a new tab`}>
        <Image src={media.src} width={media.width} height={media.height} alt={media.alt} unoptimized/>
        <span className="fair-expand-icon" aria-hidden="true"><Expand size={20} strokeWidth={1.7}/></span>
      </a>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

export default function FairToursCaseStudy({ project }: { project: Project }) {
  const [after, before, audit] = project.media;
  const overviewBreak = project.overview.indexOf("I redesigned");
  const overview = overviewBreak > 0 ? project.overview.slice(0, overviewBreak).trim() : project.overview;
  const goal = overviewBreak > 0 ? project.overview.slice(overviewBreak) : "";

  return (
    <>
      <section className="fair-hero case-hero" data-theme="dark">
        <div className="container">
          <div className="fair-hero-kicker">
            <Link href="/#projects" className="text-link back-link"><ArrowLeft size={18}/> All projects</Link>
            <p className="label">{project.category}</p>
          </div>
          <div className="fair-hero-stage" data-pointer-stage>
            <span className="fair-pointer-light" aria-hidden="true"/>
            <h1 className="display fair-hero-title" data-loop>
              <span className="fair-hero-mask"><span>Fair Tours &amp;</span></span>{" "}
              <span className="fair-hero-mask"><em className="fair-title-ink">Travels.</em></span>
            </h1>
            <div className="fair-hero-intro">
              <p className="case-lead">{project.description}</p>
              <div className="actions fair-hero-actions">
                {project.links.map(link => <a key={link.href} href={link.href} className="pill fair-primary-action" target="_blank" rel="noreferrer">
                  {link.label}<ArrowUpRight size={19}/>
                </a>)}
                <a className="pill fair-secondary-action" href="#audit">View audit<ArrowDown size={18}/></a>
              </div>
            </div>
          </div>
          <figure className="fair-cover" data-loop data-pointer-stage>
            <span className="fair-cover-light" aria-hidden="true"/>
            <span className="fair-pointer-light" aria-hidden="true"/>
            <Image preload unoptimized src={after.src} alt={after.alt} width={after.width} height={after.height}/>
            <figcaption>{after.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="chapter fair-overview" data-theme="light" aria-labelledby="fair-overview-title">
        <div className="container">
          <div className="fair-facts" data-reveal>
            <div><p className="label">Role</p><p>{project.role}</p></div>
            <div><p className="label">Status</p><p><span className="fair-status-dot" aria-hidden="true"/>{project.status}</p>{project.period && <p className="fair-period">{project.period}</p>}</div>
            <div><p className="label">Stack</p><div className="tag-row">{project.stack.map(skill => <span className="tag" key={skill}>{skill}</span>)}</div></div>
          </div>
          <div className="fair-overview-layout">
            <h2 id="fair-overview-title" className="fair-section-title" data-case-heading>
              <span className="fair-heading-mask"><span data-heading-line>Project</span></span>
              <span className="fair-heading-mask"><span data-heading-line><em>overview.</em></span></span>
            </h2>
            <div className="fair-overview-copy" data-reveal>
              <p>{overview}</p>
              {goal && <p className="fair-goal">{goal}</p>}
            </div>
          </div>
          {project.sections.map(section => (
            <div className="fair-contribution" key={section.title}>
              <h2 className="fair-section-title fair-work-title" data-case-heading>
                <span className="fair-heading-mask"><span data-heading-line>{section.title}.</span></span>
              </h2>
              <ul className="fair-work-list">
                {section.items.map(item => <li key={item} data-reveal><span className="fair-work-check" aria-hidden="true"><Check size={19} strokeWidth={1.8}/></span><span>{item}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="chapter fair-comparison" data-theme="light" aria-labelledby="comparison">
        <div className="container">
          <div className="fair-comparison-heading">
            <h2 id="comparison" className="fair-section-title" data-case-heading>
              <span className="fair-heading-mask"><span data-heading-line>Before and <em>after.</em></span></span>
            </h2>
            <p className="fair-comparison-help"><Expand size={17} strokeWidth={1.7}/> Open either screenshot to inspect the original image.</p>
          </div>
          <div className="fair-comparison-grid">
            <CompareImage media={before} before/>
            <CompareImage media={after} before={false}/>
          </div>
          <h3 className="fair-change-heading" data-reveal>What changed</h3>
          <div className="fair-change-list">
            {changes.map(change => <article key={change.area} className="fair-change-row" data-reveal>
              <h4>{change.area}</h4>
              <dl className="fair-change-pair">
                <div className="fair-change-before"><dt className="label">Before</dt><dd>{change.before}</dd></div>
                <div className="fair-change-after"><dt className="label">After</dt><dd>{change.after}</dd></div>
              </dl>
            </article>)}
          </div>
        </div>
      </section>

      <section className="chapter fair-audit" data-theme="dark" aria-labelledby="audit">
        <div className="container">
          <div className="fair-audit-heading" data-pointer-stage>
            <span className="fair-pointer-light" aria-hidden="true"/>
            <h2 className="fair-section-title" id="audit" tabIndex={-1} data-loop>Documented desktop <em className="fair-audit-ink">audit.</em></h2>
            <p>Google PageSpeed Insights · 7 November 2026</p>
          </div>
          <FairAuditMetrics/>
          <p className="fair-audit-note">Results from one historical desktop lab run. The SEO score is an audit score and does not measure ranking or traffic growth. The redesign screenshots show the visual change; there is no matched performance baseline for a before-and-after speed comparison.</p>
          <figure className="fair-audit-proof">
            <a className="fair-audit-proof-link" href={audit.src} target="_blank" rel="noreferrer" aria-label="Open the documented PageSpeed Insights screenshot at original size in a new tab">
              <Image unoptimized src={audit.src} alt={audit.alt} width={audit.width} height={audit.height}/>
              <span className="fair-expand-icon" aria-hidden="true"><Expand size={20} strokeWidth={1.7}/></span>
            </a>
            <figcaption>{audit.caption}</figcaption>
          </figure>
          <div className="actions fair-audit-actions">
            {project.links.map(link => <a key={link.href} href={link.href} className="pill fair-primary-action" target="_blank" rel="noreferrer">
              {link.label}<ArrowUpRight size={19}/>
            </a>)}
            <a className="pill fair-secondary-action" href="#comparison">Review the redesign<ArrowUpRight size={18}/></a>
          </div>
        </div>
      </section>
    </>
  );
}
