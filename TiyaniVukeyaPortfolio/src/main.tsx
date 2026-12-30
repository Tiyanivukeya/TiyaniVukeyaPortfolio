import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { Nav, Terminal, ProjectCard, ExternalLink, Skills } from './components';
import { profile, projects } from './data';
import './styles.css';

// The page: sections in reading order. Each id matches a navigation link.
function App() {
  return (
    // reducedMotion="user" follows the visitor's system accessibility setting.
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">Skip to projects</a>
      <Nav />
      <main>
        <section id="home" className="hero">
          <p className="status"><i /> Open to graduate opportunities</p>
          <h1><span>Tiyani</span> <span>Vukeya</span></h1>
          <div className="hero-grid">
            <div>
              <p className="lead">Building digital experiences where technology meets thoughtful design.</p>
              <p>Software developer focused on building modern applications, intelligent systems, and beautifully crafted digital experiences.</p>
              <a className="button solid" href="#work">Explore my projects</a>
              <a className="button" href="#contact">Contact me</a>
            </div>
            <Terminal />
          </div>
          <a className="scroll" href="#work">Scroll <ArrowDown size={14} /></a>
        </section>

        <section id="work">
          <h2>Selected work</h2>
          <div className="projects">{projects.map((p) => <ProjectCard key={p.title} project={p} />)}</div>
        </section>

        <section id="about" className="about">
          <h2>About</h2>
          <div>
            <p className="statement">I am Tiyani Vukeya, a Bachelor of Information Technology in Business Systems student with a passion for software development, technology, and solving real-world problems through digital solutions.</p>
            <p className="intro">I enjoy developing applications, exploring emerging technologies, and creating digital experiences that combine functionality, usability, and thoughtful design.</p>
            {/* A description list pairs each label with its value. */}
            <dl>
              <div><dt>Studying</dt><dd>BIT in Business Systems</dd></div>
              <div><dt>Building</dt><dd>Web, mobile and AI-powered applications</dd></div>
              <div><dt>Focus</dt><dd>Functionality, usability and thoughtful design</dd></div>
            </dl>
          </div>
        </section>

        <section id="skills">
          <h2>Technical skills</h2>
          <Skills />
        </section>

        <section id="contact" className="contact">
          <h2>Let’s build something meaningful.</h2>
          <a className="button solid" href={'mailto:' + profile.email}><Mail size={16} /> Email me</a>
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
          {profile.cv
            ? <a className="button" href={profile.cv} download><Download size={16} /> Download CV</a>
            : <span className="button pending">Download CV (to be added)</span>}
        </section>
      </main>
      <footer>
        {/* getFullYear() keeps the copyright year current. */}
        <span>© {new Date().getFullYear()} Tiyani Vukeya</span>
        {profile.linkedin && <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>}
        {profile.github && <ExternalLink href={profile.github}>GitHub</ExternalLink>}
        <a className="button" href="#home">Back to top</a>
      </footer>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
