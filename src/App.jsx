import { useEffect, useState } from 'react';
import { profile, stats, projects, skills, experience, education, languages } from './data.js';

const NAV = [
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

function Icon({ name }) {
  const paths = {
    github: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z',
    linkedin: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z',
    mail: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.4V17h16V7.4z',
    external: 'M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
    download: 'M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3zM4 18h16v2H4z',
    menu: 'M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z',
    close: 'M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6z',
  };
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} fill="currentColor" />
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">KC</span>
          <span>Khumbo Chirwa</span>
        </a>
        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav className={`nav ${open ? 'open' : ''}`}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn-small" href={profile.cv} download>
            <Icon name="download" /> CV
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="badge"><span className="dot" /> Available for remote work · {profile.timezone}</p>
          <h1>
            Hi, I'm Khumbo.<br />
            <span className="accent">I build reliable backends</span> for real-world apps.
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <a className="btn" href="#projects">See my work</a>
            <a className="btn btn-ghost" href={profile.cv} download><Icon name="download" /> Download CV</a>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
            <span className="muted">{profile.location}</span>
          </div>
        </div>
        <div className="hero-photo">
          <img src={profile.photo} alt="Khumbo Chirwa" width="640" height="800" />
          <div className="photo-card">
            <span className="mono">{'{ role: "backend" }'}</span>
            <strong>{profile.role}</strong>
          </div>
        </div>
      </div>
      <div className="container stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Gallery({ shots }) {
  const [i, setI] = useState(0);
  return (
    <div className="gallery">
      <div className="browser">
        <div className="browser-bar"><i /><i /><i /><span>mubas-seats.onrender.com</span></div>
        <img src={shots[i].src} alt={shots[i].caption} loading="lazy" />
      </div>
      <p className="caption">{shots[i].caption}</p>
      <div className="thumbs">
        {shots.map((s, n) => (
          <button key={s.src} className={n === i ? 'active' : ''} onClick={() => setI(n)} aria-label={s.caption}>
            <img src={s.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Tags({ items }) {
  return <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Projects() {
  const [featured, ...others] = projects;
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="eyebrow">Projects</p>
        <h2>Things I've built</h2>

        <article className="featured">
          <div className="featured-head">
            <div>
              <span className="status live">{featured.status}</span>
              <h3>{featured.title}</h3>
              <p className="muted">{featured.tagline}</p>
            </div>
            <a className="btn" href={featured.live} target="_blank" rel="noreferrer">Open live app <Icon name="external" /></a>
          </div>
          <Gallery shots={featured.screenshots} />
          <div className="featured-body">
            <div>
              <h4>The problem</h4>
              <p>{featured.problem}</p>
              <h4>Tech</h4>
              <Tags items={featured.stack} />
            </div>
            <div>
              <h4>What I built</h4>
              <ul className="checks">{featured.built.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          </div>
        </article>

        <div className="cards">
          {others.map((p) => (
            <article key={p.title} className="card">
              <span className={`status ${p.status.includes('planning') ? 'soon' : ''}`}>{p.status}</span>
              <h3>{p.title}</h3>
              <p className="muted">{p.tagline}</p>
              <ul className="checks small">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
              <Tags items={p.stack} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <p className="eyebrow">Skills</p>
        <h2>What I work with</h2>
        <div className="skill-grid">
          {skills.map((s) => (
            <div key={s.group} className="skill-card">
              <h3>{s.group}</h3>
              <Tags items={s.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container two-col">
        <div>
          <p className="eyebrow">Experience</p>
          <h2>Where I've worked</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role}>
                <span className="when">{e.when}</span>
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
                <p className="muted">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="eyebrow">Education</p>
          <h2>Studies</h2>
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.title}>
                <span className="when">{e.when}</span>
                <h3>{e.title}</h3>
                <p className="org">{e.org}</p>
              </li>
            ))}
          </ol>
          <p className="languages"><strong>Languages:</strong> {languages}</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-box">
        <p className="eyebrow">Contact</p>
        <h2>Let's work together</h2>
        <p className="lead">{profile.available} The fastest way to reach me is email.</p>
        <div className="actions center">
          <a className="btn btn-light" href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
          <a className="btn btn-ghost-light" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
          <a className="btn btn-ghost-light" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" /> GitHub</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('.section h2, .featured, .card, .skill-card, .timeline li');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} {profile.name} · Built with React</div>
      </footer>
    </>
  );
}
