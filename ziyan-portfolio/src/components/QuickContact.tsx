"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Linkedin, Mail, MessageCircle, Send, X } from "lucide-react";

type QuickContactProps = {
  email: string;
  linkedin: string;
};

/** Direct contact links only; no simulated chatbot or automatic message sends. */
export default function QuickContact(props: QuickContactProps) {
  const pathname = usePathname();
  return <QuickContactPanel key={pathname} {...props}/>;
}

function QuickContactPanel({ email, linkedin }: QuickContactProps) {
  const [open, setOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const widget = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !widget.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [open]);

  function closePanel() {
    setOpen(false);
    trigger.current?.focus();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <div className="quick-contact" ref={widget}>
      <button
        className="quick-contact-trigger"
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setCopyStatus("idle");
          setOpen(current => !current);
        }}
      >
        <span className="quick-trigger-icon" aria-hidden="true">{open ? <X size={21} strokeWidth={1.8}/> : <MessageCircle size={21} strokeWidth={1.8}/>}</span>
        <span>{open ? "Close" : "Contact"}</span>
      </button>
      <section id={panelId} className="quick-contact-panel" aria-labelledby={titleId} hidden={!open}>
        <div className="quick-contact-header">
          <div>
            <h2 id={titleId}>Get in <em>touch.</em></h2>
            <p>For job opportunities and projects.</p>
          </div>
          <button ref={closeButton} onClick={closePanel} type="button" className="quick-close" aria-label="Close contact panel">
            <X size={19} strokeWidth={1.8}/>
          </button>
        </div>
        <div className="quick-contact-options">
          <div className="quick-email-option">
            <a href={`mailto:${email}`} className="quick-option" onClick={closePanel}>
              <span className="quick-option-icon"><Mail size={20} strokeWidth={1.65}/></span>
              <span className="quick-option-text"><strong>Email</strong><span>{email}</span></span>
              <ArrowUpRight className="quick-option-arrow" size={17} strokeWidth={1.7}/>
            </a>
            <button className="quick-copy" type="button" onClick={copyEmail} aria-label={copyStatus === "copied" ? "Email address copied" : "Copy email address"} title={copyStatus === "copied" ? "Copied" : "Copy email address"}>
              {copyStatus === "copied" ? <Check size={17} strokeWidth={1.8}/> : <Copy size={17} strokeWidth={1.65}/>}
            </button>
          </div>
          <a href={linkedin} target="_blank" rel="noreferrer" className="quick-option" onClick={closePanel}>
            <span className="quick-option-icon"><Linkedin size={20} strokeWidth={1.65}/></span>
            <span className="quick-option-text"><strong>LinkedIn</strong><span>Connect professionally</span></span>
            <ArrowUpRight className="quick-option-arrow" size={17} strokeWidth={1.7}/>
          </a>
          <Link href="/#inquiry" className="quick-option quick-inquiry" onClick={() => setOpen(false)}>
            <span className="quick-option-icon"><Send size={19} strokeWidth={1.65}/></span>
            <span className="quick-option-text"><strong>Inquiry form</strong><span>Share a project or opportunity</span></span>
            <ArrowUpRight className="quick-option-arrow" size={17} strokeWidth={1.7}/>
          </Link>
        </div>
        <p className="quick-contact-status" role="status">{copyStatus === "copied" ? "Email address copied." : copyStatus === "failed" ? "Couldn’t copy. You can select the email address above." : ""}</p>
      </section>
    </div>
  );
}
