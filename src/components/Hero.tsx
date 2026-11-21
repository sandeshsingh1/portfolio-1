import { motion } from "framer-motion";
import { profile } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import AgentTrace from "./AgentTrace";

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const anim = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section className="hero" id="top">
      <div className="shell grid-12 hero__grid">
        <div className="hero__copy">
          <motion.p className="hero__eyebrow" {...anim} transition={{ duration: 0.45 }}>
            {profile.role}
          </motion.p>
          <motion.h1
            className="hero__headline"
            {...anim}
            transition={{ duration: 0.5, delay: reduced ? 0 : 0.06 }}
          >
            {profile.headline}
          </motion.h1>
          <motion.p
            className="hero__subline"
            {...anim}
            transition={{ duration: 0.5, delay: reduced ? 0 : 0.12 }}
          >
            {profile.subline}
          </motion.p>
          <motion.div
            className="hero__actions"
            {...anim}
            transition={{ duration: 0.45, delay: reduced ? 0 : 0.18 }}
          >
            <a className="btn-solid" href="#work">
              View case studies
            </a>
            <div className="text-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={profile.emailHref}>Email</a>
            </div>
          </motion.div>
        </div>
        <div className="hero__trace">
          <AgentTrace />
        </div>
      </div>
    </section>
  );
}
