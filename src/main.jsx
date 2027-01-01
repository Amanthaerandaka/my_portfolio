import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUp, ArrowUpRight, Mail, Menu, X, Code2, Palette, Gamepad2, Sparkles, Moon, Sun } from 'lucide-react';
import './petcare-style.css';

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'PHP', 'MySQL', 'Git'];
const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const navItems = ['Home', 'About', 'Services', 'Projects', 'Contact'];

const projects = [
  { title: 'Web Development', type: 'Responsive websites', image: asset('web.png'), tag: 'Frontend' },
  { title: 'Game Development', type: 'Interactive game experiences', image: asset('game.jpg'), tag: 'Creative tech' },
  { title: 'App Development', type: 'Useful mobile-first interfaces', image: asset('app design2.png'), tag: 'UI / UX' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [themeAnimating, setThemeAnimating] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) return;

    setActiveSection(sectionId);
    closeMenu();
    window.history.replaceState(null, '', `#${sectionId}`);
    window.scrollTo({
      top: Math.max(0, section.offsetTop - 112),
      behavior: 'smooth',
    });
  };
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:amanthaerandaka@gmail.com?subject=${subject}&body=${body}`;
  };
  const toggleTheme = () => {
    setThemeAnimating(true);
    setDarkMode((current) => !current);
    window.setTimeout(() => setThemeAnimating(false), 720);
  };

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#0f172a' : '#f5fbff';
    document.documentElement.style.backgroundColor = darkMode ? '#0f172a' : '#f5fbff';
  }, [darkMode]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);

    const updateActiveSection = () => {
      const marker = window.scrollY + (window.innerHeight * 0.5);
      setScrolled(window.scrollY > 24);
      let current = 'home';
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section.id;
      });
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <div className={`site-shell ${darkMode ? 'dark-mode' : 'youth-mode'}`}>
      <div className="noise" />
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-orb ambient-teal" />
        <span className="ambient-orb ambient-coral" />
        <span className="ambient-orb ambient-gold" />
      </div>
      <div className={`theme-transition ${themeAnimating ? 'active' : ''}`} aria-hidden="true" />
      <nav className={`nav container ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={(event) => handleNavClick(event, 'home')}><span className="brand-mark">A</span><span className="brand-name">AMANTHA</span></a>
        <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="site-navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div id="site-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => {
            const sectionId = item.toLowerCase();
            return <a key={item} className={activeSection === sectionId ? 'active' : ''} href={`#${sectionId}`} aria-current={activeSection === sectionId ? 'page' : undefined} onClick={(event) => handleNavClick(event, sectionId)}>{item}</a>;
          })}
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}<span>{darkMode ? 'Light' : 'Dark'}</span>
          </button>
          <a className="nav-cta" href="#contact" onClick={(event) => handleNavClick(event, 'contact')}>Let’s talk <ArrowUpRight size={16} /></a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero container section-pad">
          <div className="hero-copy reveal">
            <div className="eyebrow"><Sparkles size={15} /> Available for creative projects</div>
            <p className="hero-kicker">Software engineer · Ceybase IT</p>
            <h1>Amantha<br /><em>Erandaka.</em></h1>
            <p className="hero-text">I build clean digital experiences, thoughtful interfaces and practical web solutions with a growing focus on modern software engineering.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={18} /></a>
              <a className="button button-secondary" href="#contact"><Mail size={16} /> Contact me <ArrowUpRight size={16} /></a>
            </div>
            <div className="socials">
              <a href="https://github.com/amanthaerandaka" target="_blank" rel="noreferrer" aria-label="GitHub" className="brand-icon">GH</a>
              <a href="mailto:amanthaerandaka@gmail.com" aria-label="Email"><Mail size={19} /></a>
            </div>
          </div>
          <div className="hero-visual reveal delay">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="portrait-wrap"><img src={asset('profile-suit.png')} alt="Amantha Erandaka in a suit" /></div>
            <div className="floating-card card-top"><span className="status-dot" /> Building the future</div>
            <div className="floating-card card-bottom"><strong>3+</strong><span>creative<br />directions</span></div>
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="container two-column">
            <div><p className="section-label">01 / About me</p><h2>Ideas become<br /><em>experiences.</em></h2></div>
            <div className="about-copy"><p>I’m Amantha Erandaka, a software engineering professional working at Ceybase IT. I enjoy turning ideas into simple, useful and visually engaging digital products.</p><p>My work combines development, interface thinking and continuous learning to create products that feel purposeful, polished and easy to use.</p><a className="text-link" href="#contact">Let’s create something <span>↗</span></a></div>
          </div>
        </section>

        <section id="services" className="container section-pad services">
          <div className="section-heading"><div><p className="section-label">02 / What I do</p><h2>Built with curiosity<br /><em>and purpose.</em></h2></div><p>From a first sketch to a working product, I care about every detail that makes an experience memorable.</p></div>
          <div className="service-grid">
            {[['01', Code2, 'Web development', 'Fast, responsive and accessible websites that work beautifully on every screen.'], ['02', Palette, 'UI / UX design', 'Clear interfaces with a visual language that makes products feel effortless.'], ['03', Gamepad2, 'Game development', 'Playful digital experiences that combine story, interaction and technology.']].map(([number, Icon, title, text]) => <article className="service-card" key={title}><span className="service-number">{number}</span><Icon size={27} /><h3>{title}</h3><p>{text}</p><ArrowUpRight className="service-arrow" size={20} /></article>)}
          </div>
        </section>

        <section id="projects" className="projects section-pad">
          <div className="container"><div className="section-heading"><div><p className="section-label">03 / Selected work</p><h2>A few things<br /><em>I’ve explored.</em></h2></div><a className="text-link" href="https://github.com/amanthaerandaka" target="_blank" rel="noreferrer">View GitHub <span>↗</span></a></div>
            <div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.title}><div className="project-image"><img src={project.image} alt={project.title} /><span>{project.tag}</span></div><div className="project-info"><div><h3>{project.title}</h3><p>{project.type}</p></div><a href="#contact" aria-label={`Ask about ${project.title}`}><ArrowUpRight size={20} /></a></div></article>)}</div>
          </div>
        </section>

        <section className="container skills section-pad"><div className="skills-panel"><div><p className="section-label">04 / Toolkit</p><h2>Learning,<br /><em>always.</em></h2></div><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></section>

        <section id="contact" className="contact section-pad"><div className="container contact-inner"><div><p className="section-label">05 / Get in touch</p><h2>Have an idea?<br /><em>Let&apos;s talk.</em></h2><p className="contact-text">I&apos;m open to conversations about creative projects, collaborations and opportunities.</p><a className="contact-email" href="mailto:amanthaerandaka@gmail.com">amanthaerandaka@gmail.com <ArrowUpRight size={20} /></a></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={handleContactSubmit}><div className="form-row"><label><span>Name</span><input name="name" type="text" placeholder="Your name" required /></label><label><span>Email</span><input name="email" type="email" placeholder="you@example.com" required /></label></div><label><span>Message</span><textarea name="message" rows="4" placeholder="Tell me about your idea..." required /></label><button className="button button-primary" type="submit">Send message <ArrowUpRight size={17} /></button></form></div></div></section>
      </main>
      <footer className="footer">
        <div className="footer-inner container">
          <div className="footer-brand">
            <a className="footer-lockup" href="#home"><span className="footer-mark">A</span><span>AMANTHA</span></a>
            <small>Software engineering & digital experiences.</small>
          </div>
          <div className="footer-meta"><span>© {new Date().getFullYear()} Amantha Erandaka</span><span>Designed by Amantha Erandaka</span></div>
          <a className="back-top" href="#home"><span>Back to top</span><span className="back-top-icon"><ArrowUp size={16} /></span></a>
        </div>
      </footer>
    </div>
  );
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
