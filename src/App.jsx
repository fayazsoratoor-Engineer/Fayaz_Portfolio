import React, { useState } from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Code2, Database, Globe, Smartphone, GraduationCap, MapPin,
  ExternalLink, Sparkles, ChevronDown
} from "lucide-react";
import "./App.css";

const skills = [
  { name: "HTML", level: "Building" },
  { name: "CSS", level: "Building" },
  { name: "JavaScript", level: "Learning" },
  { name: "Python", level: "Beginner" },
  { name: "React", level: "Learning" },
  { name: "Git and GitHub", level: "Practicing" },
  { name: "Pandas", level: "Project use" },
  { name: "NumPy", level: "Project use" }
];

const projects = [
  {
    number: "01",
    name: "DataNexis",
    type: "Data Intelligence Platform",
    description: "An academic project concept focused on profiling tabular datasets, detecting data quality issues, diagnosing possible causes, and recommending corrective actions.",
    tags: ["Python", "Pandas", "NumPy", "Scikit learn"],
    status: "In development",
    link: ""
  },
  {
    number: "02",
    name: "GramSeva",
    type: "Digital Services Platform",
    description: "A web platform concept that brings useful digital services together for village communities, including document services and application assistance.",
    tags: ["React", "JavaScript", "CSS", "Web"],
    status: "In development",
    link: ""
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">F</span>
          <span>Fayaz<span className="brand-dot">.</span></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["Home", "About", "Skills", "Projects", "Education", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR LEARNING AND OPPORTUNITIES</div>
            <p className="hello">Hello, I'm</p>
            <h1>Fayaz <span>Soratoor</span></h1>
            <h2>Computer Science Engineering Student <span className="accent">|</span> Aspiring Full Stack Developer</h2>
            <p className="hero-description">
              I enjoy learning how technology works and building practical web solutions.
              I am developing my skills in frontend development, programming, and data focused applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Contact me <Mail size={16} /></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/fayazsoratoor-Engineer" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
              <span className="social-line" />
              <span className="location"><MapPin size={14} /> Karnataka, India</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-a" />
            <div className="visual-orbit orbit-b" />
            <div className="profile-card">
              <div className="profile-top"><span>PORTFOLIO / 2026</span><Sparkles size={17} /></div>
              <div className="avatar-placeholder">F<span>.</span></div>
              <p className="profile-name">Fayaz Soratoor</p>
              <p className="profile-role">Aspiring Full Stack Developer</p>
              <div className="profile-divider" />
              <div className="profile-meta"><span>FOCUS</span><strong>Web Development</strong></div>
              <div className="profile-meta"><span>BASED IN</span><strong>Karnataka, India</strong></div>
              <div className="profile-bottom"><Code2 size={16} /> Turning ideas into digital experiences</div>
            </div>
            <div className="floating-chip chip-code"><Code2 size={16} /> Clean code</div>
            <div className="floating-chip chip-web"><Globe size={16} /> Web projects</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore <ChevronDown size={15} /></a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="section-kicker">A LITTLE INTRODUCTION</p>
            <h2>About <span>me</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-lead">
              <p className="large-copy">I am a Computer Science Engineering student who is curious about building useful technology.</p>
              <p className="muted-copy">
                I am currently strengthening my programming and web development foundations.
                I like learning step by step, practicing through projects, and improving by solving real problems.
                My current career goal is to become a Full Stack Developer.
              </p>
            </div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-icon"><GraduationCap /></span><div><small>EDUCATION</small><strong>BE, Computer Science</strong><p>AGMRCET, Varur</p></div></div>
              <div className="fact-card"><span className="fact-icon"><MapPin /></span><div><small>LOCATION</small><strong>Karnataka, India</strong><p>Based near Hubballi</p></div></div>
              <div className="fact-card"><span className="fact-icon"><Code2 /></span><div><small>CAREER GOAL</small><strong>Full Stack Developer</strong><p>Learning and building every day</p></div></div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="section-kicker">WHAT I AM LEARNING</p>
            <h2>Technical <span>skills</span></h2>
            <p className="section-subtitle">My current learning toolkit. Skill levels are described honestly and will grow with practice.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill.name}>
                <span className="skill-number">0{index + 1}</span>
                <div className="skill-symbol">{index < 3 ? <Code2 /> : index === 3 ? <Database /> : index === 4 ? <Globe /> : <Smartphone />}</div>
                <div><strong>{skill.name}</strong><small>{skill.level}</small></div>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading heading-row">
            <div><p className="section-kicker">SELECTED WORK</p><h2>Featured <span>projects</span></h2></div>
            <p className="section-subtitle">Academic and practical ideas I am developing through code.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><span>PROJECT {project.number}</span><span className="project-status">{project.status}</span></div>
                <div className="project-art">
                  <div className="art-window"><div className="window-dots"><i /><i /><i /></div><div className="art-lines"><b /><b /><b /><b /></div><div className="art-orb" /></div>
                </div>
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-footer">
                  <span>Academic project</span>
                  {project.link ? <a href={project.link} target="_blank" rel="noreferrer">View project <ExternalLink size={14} /></a> : <span className="coming-soon">Link coming soon</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <p className="section-kicker">MY LEARNING JOURNEY</p>
            <h2>Education <span>& journey</span></h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-label">CURRENT</span>
                <h3>Bachelor of Engineering, Computer Science</h3>
                <p className="timeline-place">A.G.M. Rural College of Engineering and Technology, Varur</p>
                <p className="muted-copy">Building foundations in computer science while developing practical programming and software project skills.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <p className="section-kicker">HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let's build something <span>useful.</span></h2>
            <p>I am interested in learning, collaborating, and connecting with people in technology.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:your.email@example.com">Send me an email <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="https://github.com/fayazsoratoor-Engineer" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home"><span className="brand-mark">F</span><span>Fayaz<span className="brand-dot">.</span></span></a>
        <p>Designed and built with curiosity by Fayaz Soratoor.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;