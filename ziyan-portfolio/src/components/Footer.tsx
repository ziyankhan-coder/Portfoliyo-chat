import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { identity } from "@/content/portfolio";

const exploreLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="footer footer-editorial" data-theme="dark">
      <div className="container footer-wrap">
        <div className="footer-rule" aria-hidden="true"/>
        <div className="footer-main">
          <div className="footer-brand" data-pointer-stage>
            <span className="footer-pointer" aria-hidden="true"/>
            <Link className="footer-wordmark" href="/#home" aria-label="Ziyan Khan, home" data-case-heading data-loop>
              <span className="footer-word-mask" aria-hidden="true"><span data-heading-line>ziyan<em>khan.</em></span></span>
            </Link>
            <p className="footer-description" data-reveal>{identity.title}<span>{identity.location}</span></p>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation" data-reveal>
            <div className="footer-link-group">
              <p className="label">Explore</p>
              <ul>{exploreLinks.map(link => <li key={link.href}><Link href={link.href}>{link.label}<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true"/></Link></li>)}</ul>
            </div>
            <div className="footer-link-group">
              <p className="label">Connect</p>
              <ul>
                <li><a href={`mailto:${identity.email}`}>Email<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true"/></a></li>
                <li><a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true"/></a></li>
                <li><a href={identity.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true"/></a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <a className="footer-email" href={`mailto:${identity.email}`}>{identity.email}<ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true"/></a>
          <a href="#main" className="footer-top-link"><span>Back to top</span><span className="footer-top-icon"><ArrowUp size={20} strokeWidth={1.65}/></span></a>
        </div>
      </div>
    </footer>
  );
}
