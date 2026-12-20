import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Menu, Sparkles, X,
} from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'HomeEase',
    type: 'FULL-STACK PRODUCT',
    copy: 'A home services platform connecting customers with local technicians through structured bookings, job tracking, and reviews.',
    stack: ['React', 'Spring Boot', 'MySQL'],
    url: 'https://homeease-web-hari-krishnan-h.onrender.com',
    repo: 'https://github.com/hari-krishnan-h/home-ease',
    mark: 'H/',
  },
];

const skills = [
  ['01', 'Backend', 'Java · Spring Boot · REST APIs'],
  ['02', 'Frontend', 'React · JavaScript · Responsive UI'],
  ['03', 'Data', 'SQL · MySQL · Database design'],
  ['04', 'Tools', 'Git · GitHub · Maven · Postman'],
];

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function Orb() {
  const orbRef = useRef(null);
  useEffect(() => {
    const handleMove = (event) => {
      if (!orbRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;
      orbRef.current.style.setProperty('--mx', `${x}px`);
      orbRef.current.style.setProperty('--my', `${y}px`);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div className="orb-stage" ref={orbRef} aria-label="Portrait of Hari Krishnan in an animated orbital frame">
      <div className="orb-grid" />
      <div className="orbit orbit-one"><i /></div>
      <div className="orbit orbit-two"><i /></div>
      <div className="orb-core"><img className="portrait-image" src="/1793685652451.jpeg" alt="Hari Krishnan" /><div className="orb-shine" /></div>
      <div className="orb-label label-top"><span className="tiny-dot" /> BUILT WITH INTENT</div>
      <div className="orb-label label-bottom"><span>JAVA</span><b>×</b><span>REACT</span></div>
      <div className="orbit-cross cross-one">✳</div>
      <div className="orbit-cross cross-two">+</div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Hari Krishnan home"><span className="brand-symbol">h<span>.</span></span><span>hari krishnan</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#skills" onClick={closeMenu}>Capabilities</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-pulse" /> SOFTWARE DEVELOPER <span className="eyebrow-line" /> CHENNAI, INDIA</div>
            <h1>Turning ideas<br />into <em>useful</em><br />software<span className="period">.</span></h1>
            <p className="hero-sub">I’m Hari — a Java backend and full-stack developer building practical, people-first web experiences.</p>
            <div className="hero-actions">
              <a className="button button-bright" href="#work">Explore my work <ArrowDownRight size={16} /></a>
              <a className="text-link" href="https://github.com/hari-krishnan-h" target="_blank" rel="noreferrer"><Github size={17} /> GitHub profile <ArrowUpRight size={14} /></a>
            </div>
            <div className="hero-footnote"><span>AVAILABLE FOR OPPORTUNITIES</span><span className="scroll-cue"><ArrowDown size={14} /> SCROLL TO EXPLORE</span></div>
          </div>
          <div className="hero-art"><Orb /><span className="art-index">FIG. 001&nbsp; / &nbsp;CREATIVE SYSTEMS</span></div>
          <div className="hero-side-note">DESIGNING WITH LOGIC<br />BUILDING WITH CARE</div>
        </section>

        <section className="intro-band" id="about">
          <div className="section-wrap intro-inner" data-reveal>
            <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
            <div className="intro-copy"><h2>Good software should feel <span>thoughtful.</span></h2><p>I use Java, Spring Boot, React, and SQL to build practical full-stack applications. I’m especially interested in connecting thoughtful interfaces to reliable backend services.</p><a className="inline-link" href="https://github.com/hari-krishnan-h" target="_blank" rel="noreferrer">More about my work <ArrowUpRight size={15} /></a></div>
            <div className="intro-stamp"><span>CURIOUS</span><Sparkles size={17} /><span>ALWAYS</span></div>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading" data-reveal><div><div className="section-kicker"><span>02</span> SELECTED WORK</div><h2>Things I’ve <em>built.</em></h2></div><div className="heading-note">A full-stack home-services platform.<br />From booking to review.</div></div>
          <div className="project-list">
            {projects.map((project) => <article className="project-card" key={project.number} data-reveal>
              <div className="project-visual"><div className="project-visual-grid" /><div className="project-orbit o-a" /><div className="project-orbit o-b" /><div className="project-monogram">{project.mark}</div><div className="project-status"><span className="tiny-dot" /> LIVE DEMO</div><a href={project.url} target="_blank" rel="noreferrer" className="visual-open" aria-label="Open HomeEase live demo"><ArrowUpRight /></a></div>
              <div className="project-info"><div className="project-meta"><span>{project.number} / {project.type}</span><span>2026</span></div><h3>{project.title}</h3><p>{project.copy}</p><div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links"><a href={project.url} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={15} /></a><a href={project.repo} target="_blank" rel="noreferrer">Source code <Github size={15} /></a></div></div>
            </article>)}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap skills-inner" data-reveal><div className="skills-head"><div className="section-kicker"><span>03</span> WHAT I BRING</div><h2>Curious by nature.<br /><em>Builder</em> by practice.</h2><p>Tools I use to turn ideas into dependable digital products.</p></div><div className="skill-list">{skills.map(([number, title, detail]) => <div className="skill-row" key={number}><span className="skill-number">{number}</span><div><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight size={15} /></div>)}</div></div>
        </section>

        <section className="closing section-wrap" id="contact" data-reveal><div className="closing-orbit"><div /></div><div className="section-kicker"><span>04</span> YOUR NEXT COLLABORATOR?</div><h2>Let’s make<br /><em>something matter.</em></h2><a className="button button-bright" href="https://github.com/hari-krishnan-h" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={16} /></a><div className="closing-aside">OPEN TO GOOD IDEAS<br />AND BETTER QUESTIONS.</div></section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#top"><span className="brand-symbol">h<span>.</span></span><span>hari krishnan</span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><span>© 2026 HARI KRISHNAN</span></footer>
    </div>
  );
}

export default App;
