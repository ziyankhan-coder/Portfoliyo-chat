"use client";
import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { identity } from "@/content/portfolio";

const types=["Job opportunity","Freelance project","Website maintenance","Other"];
export default function ContactForm({enabled}:{enabled:boolean}) {
  const [status,setStatus]=useState<"idle"|"sending"|"success"|"error"|"draft">("idle");
  const [draft,setDraft]=useState("");
  const [inquiryType,setInquiryType]=useState("");
  // A normal contact-card link still works as an anchor without JavaScript.
  useEffect(()=>{
    const selectType=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
      const source=event.target instanceof Element?event.target.closest<HTMLElement>("[data-inquiry-type]"):null;
      const value=source?.dataset.inquiryType;
      if(value&&types.includes(value))setInquiryType(value);
    };
    document.addEventListener("click",selectType);
    return()=>document.removeEventListener("click",selectType);
  },[]);
  const [copied,setCopied]=useState(false);
  const [copyFailed,setCopyFailed]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const data=Object.fromEntries(new FormData(event.currentTarget));
    const text=[`Name: ${data.name}`,`Email: ${data.email}`,`Inquiry: ${data.type}`,data.company?`Company: ${data.company}`:"",data.budget?`Estimated budget: ${data.budget}`:"",data.timeline?`Target timeline: ${data.timeline}`:"",`Message: ${data.message}`].filter(Boolean).join("\n");
    setDraft(text);setCopied(false);setCopyFailed(false);
    if(!enabled){setStatus("draft");return}
    setStatus("sending");
    try {
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      if(!response.ok)throw Error("send failed");
      setStatus("success");
    } catch {setStatus("error")}
  }
  async function copy(){
    try{await navigator.clipboard.writeText(draft);setCopied(true);setCopyFailed(false)}
    catch{setCopyFailed(true)}
  }
  return <form id="inquiry" className="inquiry-form" aria-labelledby="inquiry-title" onSubmit={submit}>
    <h3 id="inquiry-title" className="inquiry-heading">Your inquiry<span>.</span></h3>
    <div className="form-grid">
      <label>Name<input name="name" autoComplete="name" maxLength={120} required placeholder="Your name"/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com"/></label>
      <label>I’m contacting you about<select name="type" value={inquiryType} onChange={event=>setInquiryType(event.target.value)} required><option value="" disabled>Select inquiry type</option>{types.map(t=><option key={t}>{t}</option>)}</select></label>
      <label><span className="field-caption">Company or business name <small>Optional</small></span><input name="company" autoComplete="organization" maxLength={160} placeholder="Company"/></label>
      <label className="full">Project brief or message<textarea name="message" rows={5} maxLength={4000} required placeholder="Tell me about the role or project…"/></label>
      <label><span className="field-caption">Estimated budget <small>Optional</small></span><input name="budget" maxLength={100} placeholder="Budget range"/></label>
      <label><span className="field-caption">Target timeline <small>Optional</small></span><input name="timeline" maxLength={120} placeholder="When would you like to start?"/></label>
      <label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" name="website"/></label>
    </div>
    <div className="form-actions"><button className="pill light-pill inquiry-submit" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending…":enabled?"Send Inquiry":"Prepare Inquiry"}<ArrowUpRight size={17}/></button>
    {!enabled && <p className="muted">Prepare your inquiry and send it through LinkedIn. No data is sent automatically.</p>}</div>
    <div className="form-status" aria-live="polite">
      {status==="success"&&<p>Thanks for reaching out. Your message has been sent.</p>}
      {status==="error"&&<p>Your message couldn’t be sent. Please try again or connect with me on LinkedIn.</p>}
      {(status==="draft"||status==="error")&&<div className="draft-panel"><label htmlFor="draft">Your inquiry draft</label><textarea id="draft" value={draft} readOnly rows={7}/><div className="actions"><button className="pill" type="button" onClick={copy}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?"Copied":"Copy inquiry"}</button><a className="pill" href={identity.linkedin} target="_blank" rel="noreferrer">Open LinkedIn <ArrowUpRight size={16}/></a></div>{copyFailed&&<p>Copy the text manually, then open LinkedIn.</p>}</div>}
    </div>
  </form>;
}
