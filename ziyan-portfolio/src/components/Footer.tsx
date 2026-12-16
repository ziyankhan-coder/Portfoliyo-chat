import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { identity } from "@/content/portfolio";
export default function Footer(){return <footer className="footer" data-theme="dark"><div className="container footer-inner"><div><Link className="wordmark" href="/#home">ziyan<span>khan.</span></Link><p>{identity.title} · {identity.location}</p></div><nav aria-label="Footer"><Link href="/#projects">Projects</Link><Link href="/#services">Services</Link><Link href="/#contact">Contact</Link><a href={identity.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a></nav></div></footer>}
