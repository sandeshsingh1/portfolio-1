import { openProjects } from "../data/content";

export default function OpenProjects() {
  return (
    <section className="section" id="projects">
      <div className="shell">
        <span className="section-label">[03] Projects</span>
        <h2 className="section__title">Apps and sites</h2>
        <table className="project-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Description</th>
              <th scope="col">Stack</th>
              <th scope="col">Link</th>
            </tr>
          </thead>
          <tbody>
            {openProjects.map((project) => (
              <tr key={project.name}>
                <td className="project-table__name">{project.name}</td>
                <td className="project-table__desc">{project.description}</td>
                <td className="project-table__stack">{project.stack}</td>
                <td className="project-table__links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} ↗
                    </a>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
