import { experiences } from "../constants";

// Existing trusted portfolio copy supports inline markdown links.
const renderPoint = (point) => point.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
  const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  return match ? <a key={i} href={match[2]} target="_blank" rel="noreferrer">{match[1]}</a> : part.replaceAll(" — ", ": ");
});

const Experience = () => (
  <section id="work" className="page-section experience-section" aria-labelledby="experience-title">
    <h2 id="experience-title">Work experience</h2>
    <ol className="experience-list">
      {experiences.map(experience => (
        <li key={experience.id}>
          <article id={experience.id} className="career-role" aria-labelledby={`${experience.id}-title`}>
            <div className="career-heading">
              <img className="career-logo" src={experience.icon} alt="" width="40" height="40" />
              <div><h3 id={`${experience.id}-title`}>{experience.company_name}</h3><p>{experience.title}{experience.location && <span> · {experience.location}</span>}</p></div>
              <p className="experience-date">{experience.date} · {experience.duration}</p>
            </div>
            <ul className="career-points">{experience.points.map((point, i) => <li key={i}>{renderPoint(point)}</li>)}</ul>
            <ul className="stack-list" aria-label={`${experience.company_name} technologies`}>{experience.stack.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
        </li>
      ))}
    </ol>
  </section>
);

export default Experience;
