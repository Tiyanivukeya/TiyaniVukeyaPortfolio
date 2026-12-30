import { useEffect, useState, ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, Menu, X } from 'lucide-react';
import { Project, projects, skills } from './data';

// Navigation. `open` is state: changing it re-renders the mobile menu.
export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    // IntersectionObserver reports which section is crossing the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { observer.disconnect(); window.removeEventListener('keydown', onKey); };
  }, []);
  return (
    <header className="nav">
      <a className="wordmark" href="#home">Tiyani Vukeya</a>
      <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'open' : ''}>
        {['Home', 'Work', 'About', 'Skills', 'Contact'].map((name) => (
          <a key={name} href={'#' + name.toLowerCase()} aria-current={active === name.toLowerCase() ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</a>
        ))}
      </nav>
    </header>
  );
}

const code = `const developer = {
  name: "Tiyani Vukeya",
  builds: ["applications",
           "intelligent systems"],
  cares: "thoughtful design",
};`;

// Typing effect: a timer reveals one more character each tick.
export function Terminal() {
  const reduced = useReducedMotion();
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (reduced) { setLength(code.length); return; } // no typing for reduced-motion users
    const timer = setInterval(() => setLength((n) => Math.min(n + 1, code.length)), 28);
    return () => clearInterval(timer); // cleanup stops the timer if the component is removed
  }, [reduced]);
  return (
    <figure className="terminal" aria-label={code}>
      <figcaption>developer.ts</figcaption>
      <pre aria-hidden="true">{code.slice(0, length)}<span className="cursor" /></pre>
    </figure>
  );
}

// Reusable scroll reveal. `children` is whatever you wrap inside it.
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

// Each project gets its own interface sketch, so the cards don't look like copies.
// They are illustrations without figures, so no results are implied.
function Preview({ kind }: { kind: Project['preview'] }) {
  const screens = {
    finance: <>
      <b>Savings goal</b><div className="ring" />
      {['Groceries', 'Transport', 'Salary'].map((t) => <p className="row" key={t}>{t}<i /></p>)}
    </>,
    learning: <>
      <aside><i /><i /><i /><i /></aside>
      <div><b>Assignments</b>
        {['Database design', 'Java project', 'Systems analysis'].map((t) => <p className="row task" key={t}>{t}</p>)}
      </div>
    </>,
    chat: <>
      <p className="bubble">Hi, how can I help?</p>
      <p className="bubble me">Explain REST APIs</p>
      <p className="bubble typing"><i /><i /><i /></p>
      <p className="input">Message</p>
    </>,
    plant: <>
      <b>My plants</b><div className="leaves"><i /><i /><i /></div>
      <p className="row">Monstera<span>Water today</span></p>
      <div className="week">{[...'MTWTFSS'].map((d, i) => <span key={i}>{d}</span>)}</div>
    </>,
  };
  return (
    <div className={'preview ' + kind} aria-hidden="true">
      <div className="screen">{screens[kind]}</div>
    </div>
  );
}

// Displays one project; its information arrives through props.
export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false); // are the details expanded?
  return (
    <Reveal className="project">
      <Preview kind={project.preview} />
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      <button className="text-button" onClick={() => setOpen(!open)} aria-expanded={open}>
        Project details {open ? <Minus size={16} /> : <Plus size={16} />}
      </button>
      {/* AnimatePresence lets the panel animate out before React removes it. */}
      <AnimatePresence>
        {open && (
          <motion.ul className="details" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            {project.details.map((d) => <li key={d}>{d}</li>)}
          </motion.ul>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

// External link that stays safe while its URL is still a placeholder.
export function ExternalLink({ href, children }: { href: string; children: string }) {
  if (!href) return <span className="button pending">{children} (to be added)</span>;
  return <a className="button" href={href} target="_blank" rel="noreferrer">{children} <ArrowUpRight size={16} /></a>;
}

// Skills linked to evidence: choosing one shows which projects use it.
export function Skills() {
  const [selected, setSelected] = useState('React'); // the only state this section needs
  // Derived value: recalculated on each render, so it never needs its own state.
  const usedIn = projects.filter((p) => p.tags.includes(selected)).map((p) => p.title);
  return (
    <>
      <p className="hint" aria-live="polite"><b>{selected}</b> is used in {usedIn.join(' and ')}.</p>
      {Object.entries(skills).map(([group, list]) => (
        <div key={group} className="skill-row">
          <h3>{group}</h3>
          <ul>{list.map((skill) => (
            <li key={skill}>
              {projects.some((p) => p.tags.includes(skill))
                ? <button aria-pressed={selected === skill} onClick={() => setSelected(skill)}>{skill}</button>
                : skill}
            </li>
          ))}</ul>
        </div>
      ))}
    </>
  );
}
