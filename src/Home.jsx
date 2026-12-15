import { useEffect } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Works from "./components/Works";
import Contact from "./components/Contact";

const Home = () => {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <main id="main-content">
      <Hero />
      <Experience />
      <Works />
      <About />
      <Contact />
    </main>
  );
};

export default Home;
