import { experience } from "../data/content";

export default function Experience() {
  return (
    <section className="section section--compact" id="experience">
      <div className="shell">
        <span className="section-label">[02] Experience</span>
        <div className="experience-row">
          <div className="experience-row__meta">
            <h2 className="experience-row__company">{experience.company}</h2>
            <p className="experience-row__role">{experience.role}</p>
            <p className="experience-row__dates">{experience.period}</p>
          </div>
          <p className="experience-row__impact">{experience.impact}</p>
        </div>
      </div>
    </section>
  );
}
