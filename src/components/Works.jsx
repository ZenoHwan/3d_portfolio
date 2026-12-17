import { projects } from "../constants";

const Works = () => (
  <section id="projects" className="page-section projects-section" aria-labelledby="projects-title">
    <h2 id="projects-title">Projects</h2>
    <p className="section-intro">A few products I’ve built or contributed to.</p>
    <div className="project-list">
      {projects.filter(project => project.source_code_link).map(project => (
        <article id={`project-${project.name.toLowerCase().replaceAll(" ", "-")}`} className="project-item" key={project.name}>
          <div className="project-copy">
            <h3><a href={project.source_code_link} target="_blank" rel="noreferrer">{project.name} <span aria-hidden="true">↗</span></a></h3>
            <p className="project-category">{project.category}</p>
            <p>{project.summary}</p>
            <details className="project-details"><summary>Build details</summary><p>{project.description.replaceAll(" — ", ": ")}</p></details>
          </div>
          <a className="project-image" href={project.source_code_link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} (opens in a new tab)`}>
            <img src={project.image} alt={`${project.name} product preview`} width="1200" height="750" loading="lazy" decoding="async" />
          </a>
        </article>
      ))}
    </div>
    <div className="project-archive">
      <h3>Earlier projects</h3>
      {projects.filter(project => !project.source_code_link).map(project => (
        <details className="archive-project" key={project.name}>
          <summary>{project.name}<span>Archived</span></summary>
          <p>{project.description.replaceAll(" — ", ": ")}</p>
          <img src={project.image} alt={`${project.name} product preview`} width="1200" height="750" loading="lazy" decoding="async" />
        </details>
      ))}
    </div>
  </section>
);

export default Works;
