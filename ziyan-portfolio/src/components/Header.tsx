"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, identity } from "@/content/portfolio";
import MotionToggle from "./MotionToggle";
export default function Header({ home = false }: {home?:boolean}) {
  const [open,setOpen] = useState(false);
  const [theme,setTheme] = useState("dark");
  const toggle=useRef<HTMLButtonElement>(null);
  const nav=useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  useEffect(()=>{
    let raf=0;
    const onScroll=()=>{
      if(raf) return;
      raf=requestAnimationFrame(()=>{
        raf=0;
        const sections=Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
        const active=sections.find(s=>{const rect=s.getBoundingClientRect();return rect.top<=45 && rect.bottom>45;});
        if(active) setTheme(active.dataset.theme || "dark");
      });
    };
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true}); window.addEventListener("resize",onScroll);
    return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onScroll);cancelAnimationFrame(raf)};
  },[]);
  useEffect(()=>{
    if(!open)return;
    nav.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const handler=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){setOpen(false);toggle.current?.focus();}
    };
    const outside=(event:PointerEvent)=>{
      const element=event.target as Node;
      if(!nav.current?.contains(element)&&!toggle.current?.contains(element))setOpen(false);
    };
    document.addEventListener("keydown",handler);document.addEventListener("pointerdown",outside);
    return()=>{document.removeEventListener("keydown",handler);document.removeEventListener("pointerdown",outside)};
  },[open]);
  return <header className="site-header" data-current-theme={theme}>
    <a className="wordmark" href={home?"#home":"/#home"} aria-label="Ziyan Khan, home">ziyan<span>khan.</span></a>
    <div className="header-actions">
      <MotionToggle/>
      <a className="header-contact" href={home?"#contact":"/#contact"}>Let’s talk <ArrowUpRight size={16} strokeWidth={1.6}/></a>
      <button ref={toggle} className="menu-toggle" type="button" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="site-menu" onClick={()=>setOpen(v=>!v)}>{open?<X size={21}/>:<Menu size={21}/>}<span>{open?"Close":"Menu"}</span></button>
    </div>
    <AnimatePresence>
      {open && <motion.nav ref={nav} id="site-menu" className="menu-panel" aria-label="Main navigation" initial={{opacity:0,y:reduced?0:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-8}} transition={{duration:reduced?0:0.18}}>
        {navigation.map(([title,hash])=><a key={hash} href={home?"#"+hash:"/#"+hash} onClick={()=>{setOpen(false);toggle.current?.focus();}}>{title}<ArrowUpRight size={22} strokeWidth={1.4}/></a>)}
        <div className="menu-social"><a href={identity.github} target="_blank" rel="noreferrer">GitHub</a><a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
      </motion.nav>}
    </AnimatePresence>
  </header>;
}
