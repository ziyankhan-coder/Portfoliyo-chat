"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, LoaderCircle, Mail, Send, AlertCircle } from "lucide-react";
import { identity } from "@/content/portfolio";

const types=["General inquiry","Job opportunity","Freelance project","Website maintenance","Other"];

export default function ContactForm() {
  const [status,setStatus]=useState<"idle"|"sending"|"success"|"error">("idle");
  const [error,setError]=useState("");
  const [inquiryType,setInquiryType]=useState(types[0]);
  const sending=useRef(false);
  const [emailDraft,setEmailDraft]=useState("");
  const directEmail=`mailto:${identity.email}`;

  useEffect(()=>{
    const selectType=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||sending.current)return;
      const source=event.target instanceof Element?event.target.closest<HTMLElement>("[data-inquiry-type]"):null;
      const value=source?.dataset.inquiryType;
      if(value&&types.includes(value)){setInquiryType(value);setStatus("idle")}
    };
    document.addEventListener("click",selectType);
    return()=>document.removeEventListener("click",selectType);
  },[]);

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(sending.current)return;
    const form=event.currentTarget;
    const data=Object.fromEntries(new FormData(form));
    const subject=`Portfolio inquiry — ${data.type}`;
    const body=`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
    setEmailDraft(`${directEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    sending.current=true;
    setStatus("sending");
    try {
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)});
      const result=await response.json().catch(()=>null);
      if(response.ok&&result?.ok===true){
        form.reset();
        setInquiryType(types[0]);
        setEmailDraft("");
        setStatus("success");
      } else {
        setError(response.status===503
          ?"Direct sending is not available yet. You can open your email draft below."
          :response.status===429
          ?"Too many messages right now. Please try again later or email me directly."
          :response.status===400||response.status===413
          ?"Please check your name, email and message, then try again."
          :"Sending could not be confirmed. Please try again or use email directly.");
        setStatus("error");
      }
    } catch {
      setError("Sending could not be confirmed. Please try again or use email directly.");
      setStatus("error");
    } finally {sending.current=false}
  }

  return <form id="inquiry" className="inquiry-form inquiry-compact" aria-labelledby="inquiry-title" onSubmit={submit} onChange={()=>{if(status==="success"||status==="error")setStatus("idle")}}>
    <div className="inquiry-intro">
      <h3 id="inquiry-title" className="inquiry-heading">Send me a message<span>.</span></h3>
      <p>Have a role or project in mind? I’d love to hear from you.</p>
    </div>
    <fieldset disabled={status==="sending"} className="inquiry-fields">
      <legend className="sr-only">Your details</legend>
      <div className="form-grid">
        <label>Your name<input name="name" autoComplete="name" maxLength={120} required placeholder="Full name"/></label>
        <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com"/></label>
        <label><span className="field-caption">Topic <small>Optional</small></span><select name="type" value={inquiryType} onChange={event=>setInquiryType(event.target.value)}>{types.map(t=><option key={t}>{t}</option>)}</select></label>
        <label className="full">Message<textarea name="message" rows={4} maxLength={4000} required placeholder="Tell me a little about the opportunity…"/></label>
        <label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" name="website" maxLength={200}/></label>
      </div>
    </fieldset>
    <div className="form-actions">
      <button className="pill light-pill inquiry-submit" type="submit" disabled={status==="sending"}>
        {status==="sending"?<>Sending… <LoaderCircle size={17} className="inquiry-spinner" aria-hidden="true"/></>:<>Send message <Send size={17} aria-hidden="true"/></>}
      </button>
      <a className="inquiry-email-link" href={directEmail}><Mail size={17} aria-hidden="true"/> Email me directly <ArrowUpRight size={15} aria-hidden="true"/></a>
    </div>
    <div className="form-status inquiry-feedback" role="status" aria-live="polite" aria-atomic="true">
      {status==="sending"&&<p className="inquiry-sending-note">Sending your message securely…</p>}
      {status==="success"&&<div className="inquiry-result inquiry-success">
        <span className="inquiry-success-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="21"/><path d="m14 24 7 7 13-14"/></svg></span>
        <div><strong>Message sent successfully!</strong><p>Thank you for reaching out. I’ll be in touch soon.</p></div>
      </div>}
      {status==="error"&&<div className="inquiry-result inquiry-error">
        <AlertCircle size={24} aria-hidden="true"/><div><strong>Message not confirmed</strong><p>{error}</p><a href={emailDraft||directEmail}>Open email draft <ArrowUpRight size={14} aria-hidden="true"/></a></div>
      </div>}
    </div>
  </form>;
}
