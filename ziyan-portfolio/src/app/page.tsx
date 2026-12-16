import type { CSSProperties } from "react";
import { ArrowUpRight, ArrowDown, Code2, Layers, Database, Workflow, Wrench, Gauge, BriefcaseBusiness } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import AnimationDirector from "@/components/AnimationDirector";
import ProjectGallery from "@/components/ProjectGallery";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { identity, experiences, services, skills, targetRoles, education, credentials, activities, contact } from "@/content/portfolio";
const icons=[Code2,Layers,Database,Workflow,Wrench,Gauge];

function DarkChapterHeading({title}:{title:string}){
  return <h2 className="display section-heading dark-chapter-heading" data-dark-heading data-loop aria-label={title}>
    <span className="dark-heading-mask" aria-hidden="true">
      {Array.from(title).map((character,index)=><span className="dark-glyph" data-dark-glyph key={index} style={{"--glyph-index":index} as CSSProperties}>{character}</span>)}
    </span>
  </h2>;
}

function CareerTitle({title}:{title:string}){
  const separator=title.indexOf(" — ");
  return separator===-1 ? <>{title}</> : <>{title.slice(0,separator+3)}<span className="career-project-name">{title.slice(separator+3)}</span></>;
}

const careerTerms=/(Django REST|five-member team|PostgreSQL|JWT authentication|role-based permissions|AI classification service|WordPress|Elementor|technical SEO|artificial intelligence & machine learning|artificial intelligence|AI and digital literacy|CGPA \d+(?:\.\d+)?\/\d+|\b\d+(?:\.\d+)?%)/gi;
function CareerText({text}:{text:string}){
  return <>{text.split(careerTerms).map((part,index)=>index%2===1 ? <span key={index} className={/^(CGPA|\d)/i.test(part)?"career-ink career-score":"career-ink"}>{part}</span>:part)}</>;
}
export default function Home(){
  const jsonLd={"@context":"https://schema.org","@type":"Person",name:identity.name,jobTitle:identity.title,url:identity.url,sameAs:[identity.github,identity.linkedin],description:identity.description};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header home/>
    <main id="main">
      <Hero/>
      <About/>
      <section className="chapter services-chapter" id="services" data-theme="light">
        <div className="container">
          <div className="section-kicker"><span>Services</span><span>Independent development</span></div>
          <div className="service-stage" data-pointer-stage data-loop>
            <div className="chapter-pointer-light" aria-hidden="true"/>
            <h2 className="display section-heading white-chapter-heading" data-white-heading>
              <span className="white-heading-mask"><span data-heading-line>Freelance web</span></span>{" "}
              <span className="white-heading-mask"><span data-heading-line>development &amp;</span></span>{" "}
              <span className="white-heading-mask"><span data-heading-line>technical <span className="white-ink-accent">support.</span></span></span>
            </h2>
            <div className="service-visual" aria-hidden="true">
              <div className="kinetic-follow">
                <div className="kinetic-orbit orbit-back"/>
                <div className="kinetic-orbit orbit-cross"/>
                <div className="kinetic-core"/>
                <div className="kinetic-orbit orbit-front"/>
                <div className="kinetic-orbit orbit-fine"/>
              </div>
            </div>
          </div>
          <div className="editorial-copy"><p className="label">How I can help</p><p className="lead">I build new websites and web applications, improve existing ones, and provide ongoing technical support. Tell me what you need built or fixed, and we can define the scope together.</p></div>
          <div className="service-list">{services.map(([title,desc],index)=>{const Icon=icons[index];return <div className="service-row" key={title} data-reveal><Icon size={35} strokeWidth={1.35}/><h3>{title}</h3><p>{desc}</p></div>})}</div>
          <div className="service-note"><p>Need help with a software issue or a technical project that doesn’t fit one of these services? Share the requirement and I’ll let you know how I can help.</p><a className="pill dark-pill" href="#freelance-contact">Discuss a Project <ArrowUpRight size={17}/></a></div>
        </div>
      </section>
      <section className="chapter skills-chapter" id="skills" data-theme="light">
        <div className="container">
          <div className="section-kicker"><span>Skills and tools</span><span>Development stack</span></div>
          <h2 className="display section-heading white-chapter-heading skills-heading" data-white-heading data-loop>
            <span className="white-heading-mask"><span data-heading-line>Skills &amp; <span className="white-ink-accent">tools.</span></span></span>
          </h2>
          <div className="featured-skills" data-reveal data-pointer-stage aria-label="Core technologies"><span>Python</span><span>django<span className="brand-dot">.</span></span><span>React</span><span>PostgreSQL</span><span>WordPress</span><div className="chapter-pointer-light" aria-hidden="true"/></div>
          <div className="skill-rows">{skills.map(([area,items])=><div className="skill-row" key={area} data-reveal><h3>{area}</h3><div>{items.map(skill=><span className="skill" key={skill}>{skill}</span>)}</div></div>)}</div>
        </div>
      </section>
      <section className="electric-chapter" id="open-to-work" data-theme="light">
        <div className="light-bands" aria-hidden="true"/><div className="container electric-inner">
          <div className="section-kicker"><span>Open to work</span><span>Remote · Across India</span></div>
          <h2 className="display electric-heading" data-reveal>Open to software<br className="desktop-break"/> development<br className="desktop-break"/> roles.</h2>
          <div className="electric-bottom"><p>I’m open to full-time roles and internships in backend development, full-stack development, and software engineering. I’m available for remote opportunities and open to relocation across India.</p><div><p className="label">Target roles</p><ul>{targetRoles.map(role=><li key={role}>{role}</li>)}</ul></div><div className="actions"><a className="pill dark-pill" href="#recruiter-contact">Contact Me <ArrowUpRight size={17}/></a><a className="text-link" href={identity.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16}/></a><a className="text-link" href={identity.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16}/></a>{identity.resume&&<a className="text-link" href={identity.resume}>Download Resume <ArrowDown size={16}/></a>}</div></div>
        </div>
      </section>
      <ProjectGallery/>
      <section className="chapter experience-chapter" id="experience" data-theme="dark">
        <div className="container">
          <div className="section-kicker"><span>Experience</span><span>Internships &amp; client work</span></div>
          <DarkChapterHeading title="Experience."/>
          <div className="experience-list">
            {experiences.map(exp=><article className="experience-row career-row" key={exp.title} data-dark-row>
              <div data-career-piece><p className="label">{exp.org}</p><h3><CareerTitle title={exp.title}/></h3></div>
              <p data-career-piece><CareerText text={exp.description}/></p>
            </article>)}
          </div>
        </div>
      </section>
      <section className="chapter credentials-chapter" data-theme="dark" id="education"><div className="container">
        <div className="section-kicker"><span>Education &amp; training</span></div>
        <DarkChapterHeading title="Education."/>
        <div className="education-list">
          {education.map(e=><article key={e.school} className="experience-row career-row" data-dark-row>
            <div data-career-piece><h3>{e.school}</h3><p className="label"><CareerText text={e.detail}/></p></div>
            <p data-career-piece><CareerText text={e.course}/></p>
          </article>)}
        </div>
        <h3 className="subheading career-subheading" data-reveal>Certifications and <span>training</span></h3>
        <div className="credential-list">{credentials.slice(0,3).map(([title,org])=><div className="credential" key={title} data-reveal><span><CareerText text={title}/></span><span className="muted">{org}</span></div>)}</div>
        <details className="more-certificates"><summary>View additional certifications <span>+</span></summary><div className="credential-list">{credentials.slice(3).map(([title,org])=><div className="credential" key={title}><span><CareerText text={title}/></span><span className="muted">{org}</span></div>)}</div></details>
        <h3 className="subheading activities-title career-subheading" data-reveal>Achievements and <span>activities</span></h3>
        <div className="experience-list">{activities.map(([title,desc])=><article className="experience-row career-row" key={title} data-dark-row><h3 data-career-piece>{title}</h3><p data-career-piece><CareerText text={desc}/></p></article>)}</div>
      </div></section>
      <section className="chapter contact-chapter contact-v3" id="contact" data-theme="dark">
        <div className="container">
          <div className="section-kicker"><span>Contact</span><span><span className="status-dot"/> Available for work</span></div>
          <div className="contact-stage" data-loop data-pointer-stage>
            <div className="chapter-pointer-light" aria-hidden="true"/>
            <h2 className="display contact-heading" data-contact-heading aria-label="Get in touch.">
              <span className="contact-word-mask"><span data-contact-word>Get in</span></span>{" "}
              <span className="contact-word-mask"><span data-contact-word><span className="contact-ink">touch</span><span className="contact-period">.</span></span></span>
            </h2>
            <a href="#inquiry" className="contact-jump">
              <span className="contact-jump-ring" aria-hidden="true"/>
              <ArrowDown size={33} strokeWidth={1.5} aria-hidden="true"/>
              <span>Start an inquiry</span>
            </a>
          </div>
          <div className="contact-options">
            <article id="recruiter-contact" className="contact-card" data-reveal data-pointer-stage>
              <div className="chapter-pointer-light" aria-hidden="true"/>
              <div className="contact-card-head"><h3>For recruiters</h3><span className="contact-card-icon" aria-hidden="true"><BriefcaseBusiness size={23} strokeWidth={1.6}/></span></div>
              <p>{contact.recruiter}</p>
              <a href="#inquiry" className="contact-card-link" data-inquiry-type="Job opportunity">Contact About a Role <ArrowUpRight size={19}/></a>
            </article>
            <article id="freelance-contact" className="contact-card" data-reveal data-pointer-stage>
              <div className="chapter-pointer-light" aria-hidden="true"/>
              <div className="contact-card-head"><h3>For freelance clients</h3><span className="contact-card-icon" aria-hidden="true"><Code2 size={24} strokeWidth={1.6}/></span></div>
              <p>{contact.freelance}</p>
              <a href="#inquiry" className="contact-card-link" data-inquiry-type="Freelance project">Discuss Your Project <ArrowUpRight size={19}/></a>
            </article>
          </div>
          <ContactForm enabled={Boolean(process.env.CONTACT_WEBHOOK_URL)}/>
          <div className="social-links"><a href={identity.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={22}/></a><a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={22}/></a><a href={identity.url}>Portfolio <ArrowUpRight size={22}/></a></div>
        </div>
      </section>
    </main>
    <Footer/><AnimationDirector/>
  </>;
}
