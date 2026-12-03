import { practices } from "../data/content";

export default function PracticeSheet() {
  return (
    <section className="sheet" aria-label="What I build">
      <div className="shell">
        <p className="sheet__kicker">What I build</p>
        <div className="sheet__grid">
          {practices.map((practice) => (
            <article key={practice.index} className="sheet__card">
              <p className="sheet__index">{practice.index}</p>
              <h2 className="sheet__title">{practice.title}</h2>
              <p className="sheet__body">{practice.body}</p>
              <p className="sheet__note">{practice.note}</p>
              <p className="sheet__examples">
                {practice.examples.map((example, index) => (
                  <span key={example.label}>
                    {index > 0 && <span className="sheet__dot"> · </span>}
                    {example.href ? (
                      <a href={example.href} target="_blank" rel="noreferrer">
                        {example.label}
                      </a>
                    ) : (
                      example.label
                    )}
                  </span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
