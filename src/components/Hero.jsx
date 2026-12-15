import resume from "../assets/HwanChinYang.pdf";

const Hero = () => (
  <header id="overview" className="page-intro">
    <h1>Hi, I’m Hwan<span aria-hidden="true">.</span> <span className="wave" aria-hidden="true">👋</span></h1>
    <p className="intro-role">Full-stack software engineer.</p>
    <p>I build web products and the systems behind them. I have 6+ years of experience across fintech, insurance, and crypto, most recently at <a href="#coinranking">Coinranking</a>, and previously at <a href="#bjak">Bjak</a> and <a href="#seagate">Seagate</a>.</p>
    <p>I care about useful interfaces, clean APIs, and code that’s easy to keep working.</p>
    <div className="intro-links">
      <a className="button-primary" href={resume} target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a>
      <a className="button-quiet" href="mailto:hwanchinyang@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
    </div>
  </header>
);

export default Hero;
