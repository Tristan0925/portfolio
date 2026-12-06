import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('portfolio-theme') === 'dark');

  useEffect(() => {
    document.body.classList.toggle('dark-theme', darkMode);
  }, [darkMode]);

  function toggleTheme() {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    localStorage.setItem('portfolio-theme', nextMode ? 'dark' : 'light');
  }

  return (
    <header className="site-header">
      <nav className="nav shell" aria-label="Primary navigation">
        <Link className="wordmark" to="/"><span>TL</span> Tristan Laquindanum</Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <div className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          <NavLink to="/" end>About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/experience">Experience</NavLink>
          <a href="/Tristan_Laquindanum_Resume.pdf" target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span></a>
          <NavLink className="nav-contact" to="/contact">Let's talk <span aria-hidden="true">↗</span></NavLink>
          <button className="theme-toggle" type="button" aria-label="Toggle dark mode" aria-pressed={darkMode} onClick={toggleTheme}>
            {darkMode ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return <footer className="site-footer shell"><span>© 2026 Tristan Laquindanum</span><span>Made with curiosity.</span></footer>;
}

function Home() {
  return (
    <main>
      <section className="hero shell">
        <div className="hero-copy reveal">
          <p className="eyebrow">Computer Science · Software Engineering</p>
          <h1>I build useful things with <em>technology.</em></h1>
          <p className="hero-intro">I'm Tristan, a computer science student at the University of Memphis who enjoys building software, solving practical problems, and collaborating across teams.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/projects">Explore my work <span aria-hidden="true">↗</span></Link>
            <a className="text-link" href="/Tristan_Laquindanum_Resume.pdf" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-art reveal" aria-label="Abstract portrait placeholder" role="img">
          <div className="sun"></div><div className="portrait-shape"></div>
          <div className="art-label">Currently<br /><strong>learning<br />by building</strong></div>
          <span className="art-mark">✳</span>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell split-section">
          <p className="section-kicker">01 / A little about me</p>
          <div className="large-copy reveal">
            <h2>Software is strongest when engineering meets collaboration.</h2>
            <p>From game systems and cloud-deployed web applications to telemetry tools and process automation, I like taking on technical challenges and working with people to turn requirements into practical results.</p>
            <Link className="arrow-link" to="/experience">Explore my experience <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="skills-section shell">
        <div className="section-heading"><p className="section-kicker">02 / Technical skills</p><p className="muted">Tools and technologies from my resume.</p></div>
        <div className="skill-grid">
          <article className="skill-card reveal"><span className="skill-number">01</span><h3>Languages</h3><p>Java, Python, C/C++, SQL (PostgreSQL), HTML, CSS, JavaScript, Ruby, and Bash/Linux.</p></article>
          <article className="skill-card reveal"><span className="skill-number">02</span><h3>Frameworks &amp; libraries</h3><p>Spring Boot, React, Node.js, Flask, FastAPI, SFML, and JUnit.</p></article>
          <article className="skill-card reveal"><span className="skill-number">03</span><h3>Tools &amp; cloud</h3><p>Git, Docker, AWS, Google Cloud Platform, Linux, Travis CI, VS Code, and Visual Studio.</p></article>
        </div>
      </section>

      <section className="contact-band">
        <div className="shell contact-content">
          <p className="section-kicker">03 / Start a conversation</p>
          <h2>Have a good question?<br /><em>Let's find a good answer.</em></h2>
          <Link className="button button-light" to="/contact">Send me a note <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadProjects(signal) {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/projects', { signal });
      if (!response.ok) throw new Error('Projects could not be loaded.');
      const data = await response.json();
      setProjects(data.projects);
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError('Projects are temporarily unavailable. Please try again.');
      }
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadProjects(controller.signal);
    return () => controller.abort();
  }, []);

  return (
    <main>
      <section className="page-hero shell"><p className="eyebrow">Selected projects / 2021—2025</p><h1>A few things<br /><em>I've built.</em></h1><p className="page-lede">A selection of software, game development, and robotics projects from my computer science experience.</p></section>
      <section className="project-list shell">
        <p className="api-feedback" role="status" aria-live="polite">
          {loading ? 'Loading projects…' : error}
        </p>
        {error && <button className="button button-dark" type="button" onClick={() => {
          const controller = new AbortController();
          loadProjects(controller.signal);
        }}>Try again</button>}
        {!loading && !error && projects.length > 0 && (
          <>
            <article className="project-card project-card-featured reveal" key={projects[0].number}>
              <div className={`project-image ${projects[0].image}`}><span>{projects[0].number}</span></div>
              <div className="project-meta"><p className="project-type">{projects[0].type}</p><h2>{projects[0].title}</h2><p>{projects[0].description}</p></div>
            </article>
            <div className="project-pair">
              {projects.slice(1).map((project) => (
                <article className="project-card reveal" key={project.number}>
                  <div className={`project-image ${project.image}`}><span>{project.number}</span></div>
                  <div className="project-meta"><p className="project-type">{project.type}</p><h2>{project.title}</h2><p>{project.description}</p></div>
                </article>
              ))}
            </div>
          </>
        )}
        <div className="add-project"><span>+</span><p>Interested in building something together?</p><Link className="arrow-link" to="/contact">Get in touch <span aria-hidden="true">→</span></Link></div>
      </section>
    </main>
  );
}

function Experience() {
  const skills = [
    ['Developer tools & cloud', 'Git, Docker, AWS, Google Cloud Platform, Linux, Travis CI, VS Code, Visual Studio'],
    ['Languages', 'Java, Python, C/C++, SQL (PostgreSQL), HTML, CSS, JavaScript, Ruby, Bash/Linux Shell'],
    ['Frameworks & libraries', 'Spring Boot, React, Node.js, Flask, FastAPI, SFML, JUnit'],
    ['Microsoft Office', 'Word, PowerPoint, Excel, SharePoint'],
  ];

  return (
    <main>
      <section className="page-hero shell"><p className="eyebrow">The path so far</p><h1>Experience<br /><em>with context.</em></h1><p className="page-lede">The roles, lessons, and people that have shaped how I think about building useful things.</p></section>
      <section className="timeline-section shell">
        <div className="timeline-column">
          <p className="section-kicker">01 / Experience</p>
          <TimelineItem date="Jun—Aug 2026" title="Last Mile Transportation Analyst Intern" org="Nike NALC · Memphis, TN" text="Automated a business forecasting process with an Excel macro, reducing manual effort by 95%. Co-authored a strategic plan on a three-day timeline and documented workflows into SOPs." />
          <TimelineItem date="Jan—May 2026" title="Software Engineer · Industry Capstone" org="DahVarsityAI / ToyZ Electronics · Remote" text="Led a three-person agile team, built Unity telemetry and UI prefabs, and integrated the Meta Avatar system into client environments." />
        </div>
        <div className="timeline-column education">
          <p className="section-kicker">02 / Education</p>
          <TimelineItem date="Aug 2023—Dec 2026" title="Bachelor of Arts, Computer Science" org="University of Memphis · Memphis, TN" text="Expected December 2026." />
          <p className="section-kicker principles-kicker">03 / Awards &amp; honors</p>
          <ul className="principles"><li>Dean's List · 6 semesters</li><li>Honors College · 6 semesters</li><li>Google Cybersecurity Certificate · Linux, SQL, Python automation</li></ul>
        </div>
      </section>
      <section className="skills-table-section shell" aria-labelledby="skills-table-title">
        <p className="section-kicker">04 / Technical skills</p><h2 id="skills-table-title">Tools at a glance</h2>
        <table className="skills-table">
          <caption>Technical skills and tools listed on my resume</caption>
          <thead><tr><th scope="col">Category</th><th scope="col">Skills</th></tr></thead>
          <tbody>{skills.map((skill) => <tr key={skill[0]}><td>{skill[0]}</td><td>{skill[1]}</td></tr>)}</tbody>
        </table>
      </section>
    </main>
  );
}

function TimelineItem({ date, title, org, text }) {
  return <div className="timeline-item"><p className="timeline-date">{date}</p><div><h2>{title}</h2><p className="timeline-org">{org}</p><p>{text}</p></div></div>;
}

function Contact() {
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus('Please complete the highlighted fields.');
      setStatusType('error');
      return;
    }
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const firstName = name.split(/\s+/)[0];
    setSubmitting(true);
    setStatus('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: data.get('email'),
          interest: data.get('interest'),
          contactMethod: data.get('contact-method'),
          message: data.get('message'),
          consent: data.get('consent') === 'on',
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Your message could not be saved.');
      setStatus(`Thanks, ${firstName}! Your message was saved.`);
      setStatusType('success');
      form.reset();
    } catch (requestError) {
      setStatus(requestError.message || 'Your message could not be sent. Please try again.');
      setStatusType('error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <section className="page-hero shell"><p className="eyebrow">Contact</p><h1>Let's make<br /><em>something clear.</em></h1><p className="page-lede">Share a little about your project, collaboration, or question.</p></section>
      <section className="contact-section shell">
        <div className="contact-details"><p className="section-kicker">Start a conversation</p><h2>Tell me what you're building.</h2><p>Fields marked with an asterisk are required. Submitting this form saves your inquiry securely for Tristan to review.</p></div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field"><label htmlFor="name">Name <span aria-hidden="true">*</span></label><input id="name" name="name" type="text" autoComplete="name" required /></div>
            <div className="form-field"><label htmlFor="email">Email <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" autoComplete="email" required /></div>
          </div>
          <div className="form-grid">
            <div className="form-field"><label htmlFor="interest">Inquiry type <span aria-hidden="true">*</span></label><select id="interest" name="interest" required><option value="">Choose one</option><option value="project">A project</option><option value="job">A job opportunity</option><option value="collaboration">A collaboration</option><option value="question">A general question</option></select></div>
            <fieldset className="form-field"><legend>Preferred contact method</legend><label><input type="radio" name="contact-method" value="email" defaultChecked /> Email</label><label><input type="radio" name="contact-method" value="video" /> Video call</label></fieldset>
          </div>
          <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="6" placeholder="A little context goes a long way." /></div>
          <div className="consent-row"><label><input type="checkbox" name="consent" required /> I agree that Tristan may respond to this inquiry. <span aria-hidden="true">*</span></label></div>
          <button className="button button-dark" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send inquiry'} <span aria-hidden="true">↗</span></button>
          <p className={`form-status form-status-${statusType}`} role="status" aria-live="polite">{status}</p>
        </form>
      </section>
    </main>
  );
}

function NotFound() {
  return <main className="shell page-hero"><p className="eyebrow">404</p><h1>Page <em>not found.</em></h1><Link className="arrow-link" to="/">Return home <span aria-hidden="true">→</span></Link></main>;
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const titles = {
      '/': 'Tristan Laquindanum | Portfolio',
      '/projects': 'Projects | Tristan Laquindanum',
      '/experience': 'Experience | Tristan Laquindanum',
      '/contact': 'Contact | Tristan Laquindanum',
    };
    document.title = titles[location.pathname] || 'Tristan Laquindanum | Portfolio';
  }, [location.pathname]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
