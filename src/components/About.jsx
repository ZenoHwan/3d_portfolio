import { services } from "../constants";

const About = () => (
  <section id="about" className="page-section about-section" aria-labelledby="about-title">
    <h2 id="about-title">About & tools</h2>
    <p>I enjoy working across the whole product: the interface, the APIs, and the data behind it. My work has included live market data, payments, insurance integrations, and internal tools.</p>
    <dl className="capabilities">
      {services.map(({ title, stack }) => <div key={title}><dt>{title}</dt><dd><ul className="stack-list">{stack.map(item => <li key={item}>{item}</li>)}</ul></dd></div>)}
    </dl>
  </section>
);

export default About;
