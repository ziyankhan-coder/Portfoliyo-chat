import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { identity } from "@/content/portfolio";

const technologies = ["Python","Django","React","PostgreSQL","WordPress","REST APIs","AI integration"];

export default function Hero() {
  return <section className="hero hero-v2" id="home" data-theme="dark">
    <div className="container hero-container">
      <div className="hero-top" data-intro><span className="label"><span className="status-dot"/>Available for work</span><span className="label">{identity.location}</span></div>
      <div className="hero-grid">
        <div className="hero-title-block">
          <h1 className="hero-name display" aria-label="Ziyan Khan">
            <span className="line-mask"><span className="hero-line">Ziyan</span></span>
            <span className="line-mask hero-surname"><span className="hero-line">Khan<span className="hero-period">.</span></span></span>
          </h1>
          <h2 className="hero-role" data-intro>{identity.title}</h2>
        </div>
        <div className="hero-frame" data-loop>
          <div className="portrait-parallax">
            <div className="portrait-layer">
              <Image className="portrait" src="/images/portrait-cinematic.webp" alt="Cinematic studio portrait of Ziyan Khan" width={1000} height={1250} preload sizes="(max-width: 767px) 92vw, (max-width: 1100px) 46vw, 620px"/>
            </div>
          </div>
          <div className="portrait-vignette" aria-hidden="true"/>
          <div className="portrait-sweep" aria-hidden="true"/>
          <div className="portrait-orbit" aria-hidden="true"><span/></div>
        </div>
        <p className="hero-description" data-intro>{identity.intro}</p>
        <div className="hero-actions" data-intro>
          <a className="pill light-pill" href="#projects">View My Work <ArrowDown size={17} strokeWidth={1.7}/></a>
          <a className="pill" href="#freelance-contact">Discuss a Project <ArrowUpRight size={17}/></a>
          <a className="text-link" href="#recruiter-contact">Hiring Inquiry <ArrowUpRight size={15}/></a>
          {identity.resume&&<a className="text-link" href={identity.resume}>Resume <ArrowDown size={15}/></a>}
        </div>
      </div>
      <div className="hero-bottom"><span>{identity.availability}</span><a href="#about" aria-label="Scroll to About" className="scroll-circle" data-loop><ArrowDown strokeWidth={1.5} size={23}/></a></div>
    </div>
    <div className="technology-marquee" data-loop aria-label="Core technologies">
      <div className="marquee-track">
        {[0,1].map(copy=><div className="marquee-group" key={copy} aria-hidden={copy===1}>{technologies.map(tech=><span key={tech}>{tech}<i aria-hidden="true"/></span>)}</div>)}
      </div>
    </div>
  </section>;
}
