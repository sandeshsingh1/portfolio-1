import { useState } from "react";
import { profile } from "../data/content";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="shell">
        <span className="section-label">[05] Contact</span>
        <h2 className="contact__line">Let&apos;s build something that has to work in production.</h2>
        <div className="contact__email-wrap">
          <a className="contact__email" href={profile.emailHref}>
            {profile.email}
          </a>
          <button type="button" className="contact__copy" onClick={copyEmail}>
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <div className="text-links contact__social">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
