import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { featuredProjects } from "../data/content";
import type { FeaturedProject } from "../data/content";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import PfdaDiagram from "./diagrams/PfdaDiagram";
import QueryDiagram from "./diagrams/QueryDiagram";

function renderText(text: string) {
  const parts = text.split(/(\{\{[a-zA-Z0-9_]+\}\})/g);
  return parts.map((part, i) =>
    part.startsWith("{{") ? (
      <span key={i} className="placeholder">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function Diagram({ kind }: { kind: FeaturedProject["diagram"] }) {
  if (kind === "pfda") return <PfdaDiagram />;
  if (kind === "query") return <QueryDiagram />;
  return null;
}

function CaseStudy({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);
  const panelId = useId();
  const reduced = usePrefersReducedMotion();

  return (
    <article className={`case${open ? " case--open" : ""}`}>
      <button
        type="button"
        className="case__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="case__index">{String(index + 1).padStart(2, "0")}</span>
        <span className="case__main">
          <h3 className="case__title">{project.title}</h3>
          <p className="case__summary">{project.summary}</p>
          <p className="case__stack">Stack: {project.stack}</p>
        </span>
        <span className="case__arrow" aria-hidden="true">
          →
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="case__detail"
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.diagram !== "none" && (
              <div className="case__diagram">
                <Diagram kind={project.diagram} />
              </div>
            )}
            <div className="case__cols">
              {(
                [
                  ["What I owned", project.sections.owned],
                  ["Decisions", project.sections.decisions],
                  ["Outcome", project.sections.outcome],
                ] as const
              ).map(([label, items]) => (
                <div className="case__col" key={label}>
                  <h4>{label}</h4>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{renderText(item)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export default function FeaturedWork() {
  return (
    <section className="section" id="work">
      <div className="shell">
        <span className="section-label">[01] Work</span>
        <h2 className="section__title">Product and agent systems</h2>
        <p className="section__lede">
          From TrueGradient. Company code stays private, so this is the architecture.
          Public web and desktop apps are under Projects.
        </p>
        <div>
          {featuredProjects.map((project, index) => (
            <CaseStudy key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
