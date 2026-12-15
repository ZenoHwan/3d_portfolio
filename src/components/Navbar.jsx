import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../constants";
import resume from "../assets/HwanChinYang.pdf";

const sectionIds = ["overview", ...navLinks.map(nav => nav.id)];

// Which home section the reader is in. Read on scroll (not IntersectionObserver)
// because Home is lazy-loaded and its sections don't exist when the nav mounts.
const useActiveSection = (enabled) => {
  const [active, setActive] = useState("overview");
  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? sectionIds.at(-1)
        : sectionIds.findLast(id => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.35);
      setActive(current || "overview");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [enabled]);
  return active;
};

// Decorative napping cat: breathes and snores, wakes up on hover. All motion is CSS (.sidebar-cat).
const SidebarCat = () => (
  <svg className="sidebar-cat" viewBox="0 0 100 70" aria-hidden="true">
    <ellipse className="cat-shadow" cx="54" cy="64.5" rx="34" ry="2.5" />
    <path className="cat-tail" d="M80 55 q15 1 12 -15" />
    <ellipse className="cat-body" cx="54" cy="51" rx="30" ry="13.5" />
    <g className="cat-head">
      <path className="cat-fur" d="M14.5 41 15.5 24 28 34Z M30 34 42.5 24 43.5 41Z" />
      <circle className="cat-fur" cx="29" cy="46" r="15" />
      <path className="cat-pink" d="M18 36 18.6 29.5 23.5 33.5Z M34.5 33.5 39.4 29.5 40 36Z" />
      <path className="cat-eyes-closed" d="M20 47 q3.5 3 7 0 M31 47 q3.5 3 7 0" />
      <g className="cat-eyes-open"><circle cx="23.5" cy="46.5" r="2.3" /><circle cx="34.5" cy="46.5" r="2.3" /></g>
      <path className="cat-pink" d="M27.3 50.6 h3.4 l-1.7 2Z" />
      <ellipse className="cat-pink cat-blush" cx="18" cy="52" rx="2.8" ry="1.7" />
      <ellipse className="cat-pink cat-blush" cx="40" cy="52" rx="2.8" ry="1.7" />
    </g>
    <g className="cat-zzz"><text x="47" y="28">z</text><text x="55" y="19">z</text><text x="64" y="9">z</text></g>
    <path className="cat-heart" d="M56 22 c-7-5-7-10.500-3-10.500 c2 0 3 1.800 3 1.800 c0 0 1-1.800 3-1.800 c4 0 4 5.500-3 10.500Z" />
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef(null);
  useEffect(() => setOpen(false), [location]);
  const onHome = location.pathname === "/";
  const section = useActiveSection(onHome);
  const active = onHome ? section : location.pathname.startsWith("/blog") ? "blog" : null;
  const linkProps = (id, current = "location") => active === id ? { className: "is-active", "aria-current": current } : {};

  return (
    <header className="site-sidebar" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="sidebar-profile">
        <Link className="profile-link" to="/" onClick={() => { setOpen(false); window.scrollTo(0, 0); }}>
          <span className="profile-mark" aria-hidden="true">h.</span>
          <span><strong>Hwan Chin Yang</strong><small>Software engineer</small></span>
        </Link>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <nav id="navigation-links" className={`sidebar-navigation ${open ? "is-open" : ""}`} aria-label="Main navigation">
        <p className="sidebar-label">Explore</p>
        <ul>
          <li><Link to="/" {...linkProps("overview", "page")} onClick={() => { setOpen(false); window.scrollTo(0, 0); }}>Home</Link></li>
          {navLinks.map(nav => <li key={nav.id}><a href={`/#${nav.id}`} {...linkProps(nav.id)} onClick={() => setOpen(false)}>{nav.title}</a></li>)}
          <li><Link to="/blog" {...linkProps("blog", "page")}>Blog</Link></li>
        </ul>
        <div className="sidebar-resources">
          <a href={resume} target="_blank" rel="noreferrer">Résumé <span aria-hidden="true">↗</span></a>
          <a href="mailto:hwanchinyang@gmail.com">Email me <span aria-hidden="true">↗</span></a>
        </div>
        <SidebarCat />
      </nav>
    </header>
  );
};

export default Navbar;
