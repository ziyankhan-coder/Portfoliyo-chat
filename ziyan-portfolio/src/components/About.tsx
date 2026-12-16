import { ArrowUpRight, Plus, Code2, Globe2, BriefcaseBusiness } from "lucide-react";
import Link from "next/link";
import { about, highlights } from "@/content/portfolio";

const topics = [
  { title:"Engineering & AI", description:about[1], Icon:Code2 },
  { title:"Client work", description:about[2], Icon:Globe2 },
  { title:"What I’m looking for", description:about[3], Icon:BriefcaseBusiness },
];

export default function About() {
  return <section className="chapter about-chapter about-v2" id="about" data-theme="light">
    <div className="container">
      <div className="section-kicker"><span>About me</span><span>Developer · Freelancer</span></div>
      <h2 className="display section-heading about-heading">
        <span className="about-heading-line"><span data-heading-line>From requirements</span></span>
        <span className="about-heading-line"><span data-heading-line>to <em>working</em> software.</span></span>
      </h2>
      <div className="about-story">
        <article className="about-intro-card" data-reveal>
          <p className="label">About Ziyan</p>
          <p className="about-lead">I’m Ziyan Khan, a <strong>full-stack developer</strong> based in Bhopal, India.</p>
          <p className="about-study">Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at LNCT&amp;S. I’m expected to graduate in 2027.</p>
          <a href="#experience" className="text-link">Explore my experience <ArrowUpRight size={18}/></a>
        </article>
        <div className="about-topics" aria-label="More about my work">
          {topics.map(({title,description,Icon},index)=><details className="about-topic" key={title} open={index===0} data-reveal>
            <summary><span className="topic-icon"><Icon size={23} strokeWidth={1.6}/></span><h3>{title}</h3><span className="topic-plus"><Plus size={22} strokeWidth={1.6}/></span></summary>
            <div className="topic-content"><p>{description}</p></div>
          </details>)}
        </div>
      </div>
      <div className="about-metrics">
        <div className="metrics-heading"><h3>Work in numbers.</h3><p className="label">Professional highlights</p></div>
        <div className="metrics-grid">
          {highlights.map((metric,index)=><Link className={`metric-card metric-${index+1}`} key={metric.label} href={metric.href} aria-label={`${metric.display} ${metric.label}${index===4 ? ", historical desktop audit, November 2026" : ""}`} data-metric>
            <div className="metric-top"><span className="metric-number" data-count={metric.value} data-count-suffix={metric.suffix} data-count-final={metric.display}><span aria-hidden="true">{metric.display}</span></span><ArrowUpRight size={19} strokeWidth={1.6} className="metric-arrow" aria-hidden="true"/></div>
            <p>{metric.label}</p>
            {index===4&&<small>Historical desktop audit · Nov 2026</small>}
          </Link>)}
        </div>
      </div>
    </div>
  </section>;
}
