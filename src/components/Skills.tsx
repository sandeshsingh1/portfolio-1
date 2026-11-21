import { skills } from "../data/content";

export default function Skills() {
  return (
    <section className="section section--compact" id="skills" aria-label="Skills">
      <div className="shell">
        <span className="section-label">[04] Skills</span>
        <p className="skills-line">
          {skills.map((group, i) => (
            <span key={group.group}>
              {i > 0 && <span className="sep"> · </span>}
              <strong>{group.group}:</strong> {group.items}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
