import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUp, ArrowUpRight, Mail, Menu, X, Code2, Palette, Database, Sparkles, Moon, Sun } from 'lucide-react';
import './petcare-style.css';

const skills = ['C#', 'WPF / XAML', 'SQL Server', 'T-SQL', 'React', 'React Native', 'Node.js', 'MongoDB', 'HTML', 'CSS', 'JavaScript', 'Git', 'AWS', 'Azure'];
const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const resumeUrl = `${import.meta.env.BASE_URL}Amantha-Erandaka-Resume.pdf`;
const backgroundAssets = {
  light: asset('portfolio-background-light.webp'),
  youth: asset('portfolio-background-youth.webp'),
  dark: asset('portfolio-background.webp'),
};
const navItems = ['Home', 'About', 'Services', 'Projects', 'Contact'];

const projects = [
  { title: 'Tea Factory Operations Platform', type: 'C# / WPF / SQL Server', image: asset('web.webp'), tag: 'Enterprise software' },
  { title: 'Microfinance Management System', type: 'C# / WPF / MVVM / T-SQL', image: asset('game.webp'), tag: 'Desktop systems' },
  { title: 'Web & Mobile Applications', type: 'React / React Native / Node.js', image: asset('app-design.webp'), tag: 'Full-stack' },
];

const getInitialTheme = () => {
  if (typeof window === 'undefined') return false;
  try {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') return true;
    if (savedTheme === 'youth') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(getInitialTheme);
  const [themeAnimating, setThemeAnimating] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [contactStatus, setContactStatus] = useState('');
  const menuButtonRef = useRef(null);
  const navigationLockRef = useRef(0);
  const navigationTargetRef = useRef(null);
  const closeMenu = () => setMenuOpen(false);
  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) return;

    setActiveSection(sectionId);
    closeMenu();
    navigationTargetRef.current = sectionId;
    navigationLockRef.current = Date.now() + 1400;
    window.history.replaceState(null, '', `#${sectionId}`);
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    setContactStatus('Opening your email app...');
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
    try {
      window.localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'youth');
    } catch {
      // Theme still works when storage is unavailable.
    }
  }, [darkMode]);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const hashSection = window.location.hash.slice(1);
    const validSection = navItems.map((item) => item.toLowerCase()).includes(hashSection);

    window.requestAnimationFrame(() => {
      if (validSection) {
        const section = document.getElementById(hashSection);
        if (section) {
          setActiveSection(hashSection);
          section.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    const handleOutsidePointer = (event) => {
      if (menuOpen && !event.target.closest('.nav')) setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutsidePointer);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutsidePointer);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);
    let hashTimer;

    const getCurrentSection = () => {
      const marker = window.scrollY + (window.innerHeight * 0.5);
      let current = 'home';
      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= marker) current = section.id;
      });
      return current;
    };

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 24);

      const navigationTarget = navigationTargetRef.current;
      if (navigationTarget) {
        const targetElement = document.getElementById(navigationTarget);
        const targetTop = targetElement?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
        const reachedTarget = navigationTarget === 'home'
          ? targetTop <= 8
          : Math.abs(targetTop - 120) <= 14;

        if (!reachedTarget && Date.now() < navigationLockRef.current) {
          setActiveSection(navigationTarget);
          return;
        }

        navigationTargetRef.current = null;
      }

      setActiveSection(getCurrentSection());
    };

    const syncHashToViewport = () => {
      if (Date.now() < navigationLockRef.current) {
        hashTimer = window.setTimeout(syncHashToViewport, 180);
        return;
      }
      const current = getCurrentSection();
      if (window.location.hash.slice(1) !== current) {
        window.history.replaceState(null, '', `#${current}`);
      }
    };

    const handleScroll = () => {
      updateActiveSection();
      window.clearTimeout(hashTimer);
      hashTimer = window.setTimeout(syncHashToViewport, 180);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.clearTimeout(hashTimer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <div className={`site-shell ${darkMode ? 'dark-mode' : 'youth-mode'}`} style={{ '--portfolio-bg-light': `url(${backgroundAssets.light})`, '--portfolio-bg-youth': `url(${backgroundAssets.youth})`, '--portfolio-bg-dark': `url(${backgroundAssets.dark})` }}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="noise" />
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-orb ambient-teal" />
        <span className="ambient-orb ambient-coral" />
        <span className="ambient-orb ambient-gold" />
      </div>
      <div className={`theme-transition ${themeAnimating ? 'active' : ''}`} aria-hidden="true" />
      <nav className={`nav container ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={(event) => handleNavClick(event, 'home')}><span className="brand-mark">A</span><span className="brand-name">AMANTHA</span></a>
        <button ref={menuButtonRef} className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="site-navigation">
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

      <main id="main-content">
        <section id="home" className="hero container section-pad">
          <div className="hero-copy reveal">
            <div className="eyebrow"><Sparkles size={15} /> Available for creative projects</div>
            <p className="hero-kicker">Associate Software Engineer · Ceybase IT</p>
            <h1>Amantha<br /><em>Erandaka.</em></h1>
            <p className="hero-text">I build enterprise desktop systems, responsive web products and cross-platform mobile experiences with a focus on clean architecture, useful interfaces and reliable data.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects" onClick={(event) => handleNavClick(event, 'projects')}>Explore my work <ArrowUpRight size={18} /></a>
              <a className="button button-secondary" href="#contact" onClick={(event) => handleNavClick(event, 'contact')}><Mail size={16} /> Contact me <ArrowUpRight size={16} /></a>
              <a className="button button-secondary button-resume" href={resumeUrl} download><ArrowUpRight size={16} /> Download CV</a>
            </div>
            <div className="socials">
              <a href="https://github.com/amanthaerandaka" target="_blank" rel="noreferrer" aria-label="GitHub" className="brand-icon">GH</a>
              <a href="https://www.linkedin.com/in/amantha-erandaka/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="brand-icon">in</a>
              <a href="mailto:amanthaerandaka@gmail.com" aria-label="Email"><Mail size={19} /></a>
            </div>
          </div>
          <div className="hero-visual reveal delay">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="portrait-wrap"><img src={asset('profile-suit.webp')} alt="Amantha Erandaka in a suit" fetchPriority="high" decoding="async" /></div>
            <div className="floating-card card-top"><span className="status-dot" /> Building the future</div>
            <div className="floating-card card-bottom"><strong>3+</strong><span>creative<br />directions</span></div>
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="container two-column">
            <div><p className="section-label">01 / About me</p><h2>Ideas become<br /><em>experiences.</em></h2><p className="about-role">Associate Software Engineer<br />Ceybase IT</p></div>
            <div className="about-copy"><p>I&apos;m Amantha Erandaka, an Associate Software Engineer at Ceybase IT. I work across enterprise desktop, web and mobile products, turning complex workflows into dependable and thoughtful digital experiences.</p><p>My background includes C# and WPF/MVVM applications, SQL Server and T-SQL data systems, plus React, React Native, Node.js and MongoDB solutions.</p><div className="about-details"><div><strong>Education</strong><span>BSc (Hons) Software Engineering<br />Saegis Campus · 2022 - present</span></div><div><strong>Earlier experience</strong><span>Software Engineer Intern<br />Ceybase IT · Apr 2025 - Jan 2026</span></div></div><a className="text-link" href="https://www.linkedin.com/in/amantha-erandaka/" target="_blank" rel="noreferrer">View my LinkedIn <span>↗</span></a></div>
          </div>
        </section>

        <section id="services" className="container section-pad services">
          <div className="section-heading"><div><p className="section-label">02 / What I do</p><h2>Built with curiosity<br /><em>and purpose.</em></h2></div><p>From enterprise workflows to mobile-first interfaces, I build practical software that stays clear, reliable and ready to grow.</p></div>
          <div className="service-grid">
            {[['01', Code2, 'Enterprise software', 'Desktop and web systems built around real operational workflows, clean architecture and maintainable code.'], ['02', Palette, 'Web & mobile apps', 'Responsive React and React Native experiences designed for clear interaction across every screen.'], ['03', Database, 'Data & reliability', 'SQL Server, T-SQL and MongoDB solutions with performance, accuracy and resilient offline workflows in mind.']].map(([number, Icon, title, text]) => <article className="service-card" key={title}><span className="service-number">{number}</span><Icon size={27} /><h3>{title}</h3><p>{text}</p><ArrowUpRight className="service-arrow" size={20} /></article>)}
          </div>
        </section>

        <section id="projects" className="projects section-pad">
          <div className="container"><div className="section-heading"><div><p className="section-label">03 / Selected work</p><h2>Systems I&apos;ve<br /><em>helped shape.</em></h2></div><a className="text-link" href="https://github.com/amanthaerandaka" target="_blank" rel="noreferrer">View GitHub <span>↗</span></a></div>
            <div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.title}><div className="project-image"><img src={project.image} alt={project.title} loading="lazy" decoding="async" /><span>{project.tag}</span></div><div className="project-info"><div><h3>{project.title}</h3><p>{project.type}</p></div><a href="#contact" onClick={(event) => handleNavClick(event, 'contact')} aria-label={`Ask about ${project.title}`}><ArrowUpRight size={20} /></a></div></article>)}</div>
          </div>
        </section>

        <section className="container skills section-pad"><div className="skills-panel"><div><p className="section-label">04 / Toolkit</p><h2>Learning,<br /><em>always.</em></h2></div><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></section>

        <section id="contact" className="contact section-pad"><div className="container contact-inner"><div><p className="section-label">05 / Get in touch</p><h2>Have an idea?<br /><em>Let&apos;s talk.</em></h2><p className="contact-text">I&apos;m open to conversations about creative projects, collaborations and opportunities.</p><a className="contact-email" href="mailto:amanthaerandaka@gmail.com">amanthaerandaka@gmail.com <ArrowUpRight size={20} /></a></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={handleContactSubmit}><div className="form-row"><label><span>Name</span><input name="name" type="text" placeholder="Your name" required /></label><label><span>Email</span><input name="email" type="email" placeholder="you@example.com" required /></label></div><label><span>Message</span><textarea name="message" rows="4" placeholder="Tell me about your idea..." required /></label><button className="button button-primary" type="submit">Send via email <ArrowUpRight size={17} /></button><p className="contact-form-note" aria-live="polite">{contactStatus || 'Your email app will open with the message ready to send.'}</p><a className="contact-form-fallback" href="mailto:amanthaerandaka@gmail.com">Or email me directly</a></form></div></div></section>
      </main>
      <footer className="footer">
        <div className="footer-inner container">
          <div className="footer-brand">
          <a className="footer-lockup" href="#home" onClick={(event) => handleNavClick(event, 'home')}><span className="footer-mark">A</span><span>AMANTHA</span></a>
            <small>Software engineering & digital experiences.</small>
          </div>
          <div className="footer-meta"><span>© {new Date().getFullYear()} Amantha Erandaka</span><span>Designed by Amantha Erandaka</span></div>
          <a className="back-top" href="#home" onClick={(event) => handleNavClick(event, 'home')}><span>Back to top</span><span className="back-top-icon"><ArrowUp size={16} /></span></a>
        </div>
      </footer>
    </div>
  );
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
