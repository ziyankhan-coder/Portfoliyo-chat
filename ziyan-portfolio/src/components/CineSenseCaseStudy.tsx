import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Clapperboard, Code2,
  Database, Expand, Github, Layers3, Play, Search, ShieldCheck, Sparkles,
} from "lucide-react";
import type { Media, Project } from "@/content/portfolio";
import "../styles/cinesense-case.scss";

const discoveryModes = [
  {
    title: "Find similar movies",
    engine: "Content-based recommendation",
    icon: Search,
    steps: [
      { name: "Select a movie", detail: "Start with a title you like." },
      { name: "Cosine similarity", detail: "Compare it with the movie dataset." },
      { name: "Similar titles", detail: "Discover related suggestions." },
    ],
  },
  {
    title: "Discover by mood",
    engine: "Gemini-powered AI",
    icon: Sparkles,
    steps: [
      { name: "Describe your mood", detail: "Express what you want to watch." },
      { name: "Gemini API", detail: "Power the conversational discovery experience." },
      { name: "Movie discovery", detail: "Explore suggestions based on your request." },
    ],
  },
];

function CaseHeading({ first, accent, id }: { first: string; accent: string; id?: string }) {
  return (
    <h2 id={id} className="cine-section-title" data-case-heading>
      <span className="cine-heading-mask"><span data-heading-line>{first} <em>{accent}</em></span></span>
    </h2>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return project.links.map(link => {
    const github = new URL(link.href).hostname === "github.com";
    const Icon = github ? Github : ArrowUpRight;
    return (
      <a key={link.href} href={link.href} className={`pill ${github ? "cine-secondary" : "cine-primary"}`} target="_blank" rel="noreferrer">
        {github && <Icon size={17} strokeWidth={1.7}/>}
        {link.label}
        {!github && <Icon size={18} strokeWidth={1.8}/>}
      </a>
    );
  });
}

function Screenshot({ media, title, hero = false }: { media: Media; title: string; hero?: boolean }) {
  return (
    <figure className={hero ? "cine-cover" : "cine-screen"} data-loop data-pointer-stage>
      <span className="cine-frame-glow" aria-hidden="true"/>
      <span className="cine-pointer-light" aria-hidden="true"/>
      <div className="cine-frame-header">
        <span><Clapperboard size={17} strokeWidth={1.6}/>{title}</span>
        <span>Application screenshot</span>
      </div>
      <a className="cine-image" href={media.src} target="_blank" rel="noreferrer"
        aria-label={`Open ${title.toLowerCase()} screenshot at original size in a new tab`}>
        <Image src={media.src} alt={media.alt} width={media.width} height={media.height} preload={hero} unoptimized sizes="90vw"/>
        <span className="cine-expand" aria-hidden="true"><Expand size={19} strokeWidth={1.65}/></span>
      </a>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

export default function CineSenseCaseStudy({ project }: { project: Project }) {
  const [home, catalog, detail] = project.media;
  const [engine, fullstack, ai, browsing, movieDetails, accounts, integrations] = project.sections[0].items;

  const features = [
    { title: "Recommendation & AI", icon: Sparkles, items: [engine, ai] },
    { title: "Full-stack application", icon: Code2, items: [fullstack, browsing] },
    { title: "Account & integrations", icon: ShieldCheck, items: [accounts, movieDetails, integrations] },
  ];

  return (
    <>
      <section className="case-hero cine-hero" data-theme="dark" aria-labelledby="cinesense-title">
        <div className="container">
          <div className="cine-kicker">
            <Link href="/#projects" className="text-link back-link"><ArrowLeft size={18}/> All projects</Link>
            <p className="label">{project.category}</p>
          </div>
          <div className="cine-hero-stage" data-pointer-stage>
            <span className="cine-pointer-light" aria-hidden="true"/>
            <h1 id="cinesense-title" className="display cine-title" aria-label="CineSense AI." data-loop>
              <span className="cine-title-mask" aria-hidden="true"><span>CineSense</span>{" "}<em className="cine-title-ink">AI.</em></span>
            </h1>
            <div className="cine-hero-intro">
              <p className="case-lead">A full-stack movie discovery platform combining <strong>machine learning</strong> across 5,000+ movie records with Gemini-powered search, personal watchlists and embedded trailers.</p>
              <div className="cine-hero-links">
                <div className="actions"><ProjectLinks project={project}/></div>
                <a className="text-link cine-explore" href="#cine-discovery">Explore how it works<ArrowDown size={16}/></a>
              </div>
            </div>
          </div>
          <Screenshot media={home} title="Movie discovery homepage" hero/>
        </div>
      </section>

      <section className="chapter cine-overview" data-theme="light" aria-labelledby="cine-overview-title">
        <div className="container">
          <dl className="cine-facts" data-reveal>
            <div><dt className="label">My role</dt><dd>{project.role}</dd></div>
            <div><dt className="label">Status</dt><dd><span className="cine-status-dot" aria-hidden="true"/>{project.status}</dd>{project.period && <dd className="cine-period">{project.period}</dd>}</div>
            <div><dt className="label">Technology stack</dt><dd className="tag-row">{project.stack.map(skill => <span key={skill} className="tag">{skill}</span>)}</dd></div>
          </dl>
          <div className="cine-overview-layout">
            <CaseHeading first="Project" accent="overview." id="cine-overview-title"/>
            <p className="cine-overview-copy" data-reveal>{project.overview}</p>
          </div>
          <dl className="cine-highlights">
            <div className="cine-metric cine-metric-large" data-metric data-pointer-stage>
              <dt><span className="cine-pointer-light" aria-hidden="true"/><span className="cine-metric-icon"><Database size={24} strokeWidth={1.6}/></span>{project.galleryEvidence.metrics[0].label}</dt>
              <dd data-count="5000" data-count-suffix="+" data-count-final={project.galleryEvidence.metrics[0].value}>
                <span className="cine-sr-only">{project.galleryEvidence.metrics[0].value}</span>
                <span aria-hidden="true">{project.galleryEvidence.metrics[0].value}</span>
              </dd>
            </div>
            <div className="cine-metric" data-reveal data-pointer-stage>
              <dt><span className="cine-pointer-light" aria-hidden="true"/><span className="cine-metric-icon"><Layers3 size={23} strokeWidth={1.65}/></span>{project.galleryEvidence.metrics[1].label}</dt>
              <dd>{project.galleryEvidence.metrics[1].value}</dd>
              <dd className="cine-metric-detail">Cosine similarity</dd>
            </div>
            <div className="cine-metric" data-reveal data-pointer-stage>
              <dt><span className="cine-pointer-light" aria-hidden="true"/><span className="cine-metric-icon"><Sparkles size={23} strokeWidth={1.65}/></span>{project.galleryEvidence.metrics[2].label}</dt>
              <dd>{project.galleryEvidence.metrics[2].value}</dd>
              <dd className="cine-metric-detail">Conversational discovery</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="chapter cine-discovery" data-theme="dark" aria-labelledby="cine-discovery">
        <div className="container">
          <div className="cine-section-header cine-discovery-header" data-pointer-stage>
            <span className="cine-pointer-light" aria-hidden="true"/>
            <CaseHeading first="Two ways to" accent="discover." id="cine-discovery"/>
            <p data-reveal>One experience starts with a movie the viewer already likes. The other starts with a description of their mood.</p>
          </div>
          <div className="cine-discovery-grid">
            {discoveryModes.map(({ title, engine, icon: Icon, steps }) => (
              <article key={title} className="cine-mode" data-reveal>
                <div className="cine-mode-heading">
                  <div className="cine-mode-icon"><Icon size={25} strokeWidth={1.65}/></div>
                  <div><p className="label">{engine}</p><h3>{title}</h3></div>
                </div>
                <ol className="cine-steps">
                  {steps.map((step, index) => (
                    <li key={step.name}>
                      <div className="cine-step-index" aria-hidden="true">{index + 1}</div>
                      <div><h4>{step.name}</h4><p>{step.detail}</p></div>
                      {index < steps.length - 1 && <ArrowDown className="cine-step-arrow" size={15} strokeWidth={1.6} aria-hidden="true"/>}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter cine-features" data-theme="light" aria-labelledby="cine-features-title">
        <div className="container">
          <div className="cine-section-header">
            <CaseHeading first="What I" accent="built." id="cine-features-title"/>
            <p data-reveal>From the recommendation engine to a complete React and Django experience.</p>
          </div>
          <div className="cine-feature-grid">
            {features.map(({ title, icon: Icon, items }) => (
              <article className="cine-feature" key={title} data-reveal>
                <div className="cine-feature-icon"><Icon size={27} strokeWidth={1.6}/></div>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}><ArrowRight size={16} strokeWidth={1.7}/><span>{item}</span></li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter cine-gallery" data-theme="dark" aria-labelledby="cine-gallery-title">
        <div className="container">
          <div className="cine-section-header">
            <CaseHeading first="On the" accent="screen." id="cine-gallery-title"/>
            <p data-reveal>Original product screenshots show how browsing, watchlists, trailer playback and reviews fit into the movie discovery experience.</p>
          </div>
          <div className="cine-gallery-row" data-reveal>
            <div className="cine-gallery-copy">
              <Clapperboard size={25} strokeWidth={1.6}/>
              <h3>Browse &amp; save</h3>
              <p>Discover trending titles and Bollywood collections, then add movies to a personal watchlist.</p>
            </div>
            <Screenshot media={catalog} title="Movie catalog"/>
          </div>
          <div className="cine-gallery-row" data-reveal>
            <div className="cine-gallery-copy">
              <Play size={25} strokeWidth={1.6}/>
              <h3>Explore a title</h3>
              <p>View movie metadata, embedded trailers and audience reviews without leaving the discovery experience.</p>
            </div>
            <Screenshot media={detail} title="Movie detail view"/>
          </div>
          <div className="cine-closing" data-reveal>
            <p>Explore the live application or review its source code.</p>
            <div className="actions"><ProjectLinks project={project}/></div>
          </div>
        </div>
      </section>
    </>
  );
}
