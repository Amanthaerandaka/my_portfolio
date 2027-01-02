import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { ArrowUp, ArrowUpRight, Mail, Menu, X, Code2, Palette, Database, Sparkles, Moon, Sun, Gamepad2, GitBranch, Smartphone, Cloud, Terminal, Globe2, Package, ShieldCheck, Braces } from 'lucide-react';
import './petcare-style.css';

const skills = [
  ['C#', Code2], ['C', Terminal], ['WPF / XAML', Palette], ['MVVM', ShieldCheck],
  ['SQL Server', Database], ['T-SQL', Database], ['React', Code2], ['React Native', Smartphone],
  ['Node.js', Terminal], ['REST APIs', Globe2], ['MongoDB', Database], ['HTML', Braces],
  ['CSS', Palette], ['JavaScript', Braces], ['PHP', Code2], ['MySQL', Database],
  ['Git', GitBranch], ['Unity', Gamepad2], ['AWS', Cloud], ['Azure', Cloud], ['Inno Setup', Package],
];
const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const resumeUrl = `${import.meta.env.BASE_URL}Amantha-Erandaka-Resume.pdf`;
const emailComposeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=ceybaseamantha%40gmail.com';
const SocialIcon = ({ type }) => {
  if (type === 'facebook') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a19 19 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1V10H8v3h2.4v8h3.1Z" /></svg>;
  if (type === 'instagram') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.5" cy="6.6" r="1.1" fill="currentColor" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8Z" /><path fill="none" stroke="var(--cream)" strokeWidth="1.5" strokeLinejoin="round" d="m10 15.6 5.2-3.6L10 8.4v7.2Z" /></svg>;
};
const backgroundAssets = {
  light: asset('portfolio-background-light.webp'),
  youth: asset('portfolio-background-youth.webp'),
  dark: asset('portfolio-background.webp'),
};
const navItems = ['Home', 'About', 'Services', 'Projects', 'Contact'];

const projects = [
  { title: 'Large-Scale Tea Factory Operations & Logistics System', type: 'Enterprise operations platform', tech: ['C#', 'WPF', 'SQL Server', 'T-SQL'], tag: 'Enterprise software', placeholder: true },
  { title: 'Microfinance Management Application', type: 'Loan and repayment workflows', tech: ['C#', 'XAML / WPF', 'MVVM', 'SQL Server', 'T-SQL'], tag: 'FinTech systems', placeholder: true },
  { title: 'Regulated Materials & Explosives POS System', type: 'Secure POS and inventory tracking', tech: ['C#', 'WPF / MVVM', 'SQL Server', 'T-SQL', 'Inno Setup'], tag: 'Specialized POS', placeholder: true },
  { title: 'Enterprise Web & Cross-Platform Mobile Applications', type: 'Dashboards and mobile reporting', tech: ['React', 'React Native', 'REST APIs', 'Node.js', 'MongoDB'], tag: 'Web & mobile', image: asset('app-design.webp') },
  { title: 'Ama Notch — Windows Productivity Utility', type: 'Native desktop companion for system health, focus, files, media and everyday workflows', tech: ['C++17', 'Win32', 'Direct2D / DirectWrite', 'Windows APIs', 'Core Audio', 'Media Foundation', 'CMake'], tag: 'Desktop productivity', image: asset('ama-notch-hero-art.png') },
  { title: 'Unity 3D Game Prototype', type: 'Interactive gameplay and environment prototype', tech: ['Unity', 'C#'], tag: 'Game development', image: asset('game.webp') },
  { title: 'Heritance Kandalama Hotel Website', type: 'Responsive hotel web experience', tech: ['HTML', 'CSS', 'JavaScript'], tag: 'Web development', placeholder: true },
  { title: 'Flower Shop Management System', type: 'Management and order workflows', tech: ['HTML', 'CSS', 'PHP', 'MySQL'], tag: 'Web application', placeholder: true },
  { title: 'Nethu Book Shop Order Management System', type: 'Book shop ordering solution', tech: ['HTML', 'CSS', 'PHP', 'MySQL'], tag: 'Web application', image: asset('web.webp') },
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
  const [contactSending, setContactSending] = useState(false);
  const [contactFallbackUrl, setContactFallbackUrl] = useState(emailComposeUrl);
  const menuButtonRef = useRef(null);
  const navigationLockRef = useRef(0);
  const navigationTargetRef = useRef(null);
  const scrollAnimationRef = useRef(null);
  const scrollBehaviorRef = useRef(null);
  const themeTransitionRef = useRef(false);
  const closeMenu = () => setMenuOpen(false);
  const stopScrollAnimation = () => {
    if (scrollAnimationRef.current !== null) {
      window.cancelAnimationFrame(scrollAnimationRef.current);
      scrollAnimationRef.current = null;
    }
    if (scrollBehaviorRef.current !== null) {
      document.documentElement.style.scrollBehavior = scrollBehaviorRef.current;
      scrollBehaviorRef.current = null;
    }
  };
  const animateToSection = (section) => {
    const targetTop = Math.max(0, section.getBoundingClientRect().top + window.scrollY - 120);
    stopScrollAnimation();

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: targetTop, behavior: 'auto' });
      return;
    }

    const startTop = window.scrollY;
    const distance = targetTop - startTop;
    const duration = Math.min(520, Math.max(300, Math.abs(distance) * 0.16));
    const startTime = performance.now();
    scrollBehaviorRef.current = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - ((1 - progress) ** 3);
      window.scrollTo({ top: startTop + (distance * eased), behavior: 'auto' });

      if (progress < 1) {
        scrollAnimationRef.current = window.requestAnimationFrame(step);
      } else {
        scrollAnimationRef.current = null;
        document.documentElement.style.scrollBehavior = scrollBehaviorRef.current ?? '';
        scrollBehaviorRef.current = null;
      }
    };

    scrollAnimationRef.current = window.requestAnimationFrame(step);
  };
  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) return;

    setActiveSection(sectionId);
    closeMenu();
    navigationTargetRef.current = sectionId;
    navigationLockRef.current = Date.now() + 1400;
    window.history.replaceState(null, '', `#${sectionId}`);
    animateToSection(section);
  };
  const handleContactSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const fallbackSubject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const fallbackBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const preparedGmailUrl = `${emailComposeUrl}&su=${fallbackSubject}&body=${fallbackBody}`;
    setContactFallbackUrl(preparedGmailUrl);
    setContactSending(true);
    setContactStatus('Sending your message...');

    try {
      const response = await fetch('https://formsubmit.co/ajax/ceybaseamantha@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio enquiry from ${name}`,
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success === false || result?.success === 'false') {
        throw new Error('Unable to send the message');
      }
      event.currentTarget.reset();
      setContactFallbackUrl(emailComposeUrl);
      setContactStatus('Message sent successfully. Thank you!');
    } catch {
      setContactStatus('Online delivery was unavailable. Your message is ready in the Gmail draft below.');
    } finally {
      setContactSending(false);
    }
  };
  const toggleTheme = () => {
    if (themeTransitionRef.current) return;

    themeTransitionRef.current = true;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const finishTransition = () => {
      themeTransitionRef.current = false;
      setThemeAnimating(false);
    };
    const changeTheme = () => flushSync(() => setDarkMode((current) => !current));

    if (prefersReducedMotion) {
      changeTheme();
      finishTransition();
      return;
    }

    if (typeof document.startViewTransition === 'function') {
      const transition = document.startViewTransition(changeTheme);
      transition.finished.then(finishTransition, finishTransition);
      return;
    }

    setThemeAnimating(true);
    changeTheme();
    window.setTimeout(finishTransition, 720);
  };

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#0f172a' : '#f5edd9';
    document.documentElement.style.backgroundColor = darkMode ? '#0f172a' : '#f5edd9';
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
    const handleUserScrollIntent = () => stopScrollAnimation();

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutsidePointer);
    window.addEventListener('resize', handleResize);
    window.addEventListener('wheel', handleUserScrollIntent, { passive: true });
    window.addEventListener('touchstart', handleUserScrollIntent, { passive: true });
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutsidePointer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', handleUserScrollIntent);
      window.removeEventListener('touchstart', handleUserScrollIntent);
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
      <nav className={`nav container ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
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
              <a href="https://web.facebook.com/amantha.erandaka/?_rdc=1&_rdr" target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon type="facebook" /></a>
              <a href="https://www.instagram.com/amantha.erandaka/" target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon type="instagram" /></a>
              <a href="https://youtube.com/@amanthalk" target="_blank" rel="noreferrer" aria-label="YouTube"><SocialIcon type="youtube" /></a>
              <a href={emailComposeUrl} target="_blank" rel="noreferrer" aria-label="Email"><Mail size={19} /></a>
            </div>
          </div>
          <div className="hero-visual reveal delay">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="portrait-wrap"><img src={asset('profile-suit.webp')} alt="Amantha Erandaka in a suit" fetchPriority="high" decoding="async" /></div>
            <div className="floating-card card-top"><span className="status-dot" /> Building the future</div>
            <div className="floating-card card-bottom"><strong>9+</strong><span>featured<br />projects</span></div>
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="container two-column">
            <div><p className="section-label">01 / About me</p><h2>Ideas become<br /><em>experiences.</em></h2><p className="about-role">Associate Software Engineer<br />Ceybase IT</p></div>
            <div className="about-copy"><p>I&apos;m Amantha Erandaka, an Associate Software Engineer at Ceybase IT. I work across enterprise desktop, web and mobile products, turning complex workflows into dependable and thoughtful digital experiences.</p><p>My background includes C# and WPF/MVVM applications, SQL Server and T-SQL data systems, plus React, React Native, Node.js and MongoDB solutions.</p><div className="about-details"><div className="about-detail-card is-current"><span className="about-detail-label">Current position</span><strong>Associate Software Engineer</strong><span>Ceybase IT · Current</span></div><div className="about-detail-card"><span className="about-detail-label">Education</span><strong>BSc (Hons) Software Engineering</strong><span>Saegis Campus · Completed</span></div><div className="about-detail-card"><span className="about-detail-label">Earlier experience</span><strong>Software Engineer Intern</strong><span>Ceybase IT · Apr 2025 - Jan 2026</span></div></div><a className="text-link" href="https://www.linkedin.com/in/amantha-erandaka/" target="_blank" rel="noreferrer">View my LinkedIn <span>↗</span></a></div>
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
            <div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.title}><div className="project-image">{project.placeholder ? <div className="project-placeholder"><span>Project preview</span><strong>{project.title}</strong><small>Screenshot coming soon</small></div> : <img src={project.image} alt={project.title} loading="lazy" decoding="async" />}<span>{project.tag}</span></div><div className="project-info"><div><h3>{project.title}</h3><p>{project.type}</p><div className="project-tech">{project.tech.map((technology) => <span key={technology}>{technology}</span>)}</div></div><a href="#contact" onClick={(event) => handleNavClick(event, 'contact')} aria-label={`Ask about ${project.title}`}><ArrowUpRight size={20} /></a></div></article>)}</div>
          </div>
        </section>

        <section className="container skills section-pad"><div className="skills-panel"><div><p className="section-label">04 / Toolkit</p><h2>Learning,<br /><em>always.</em></h2></div><div className="skill-list">{skills.map(([label, Icon]) => <span key={label} title={label}><Icon size={17} aria-hidden="true" /><b>{label}</b></span>)}</div></div></section>

        <section id="contact" className="contact section-pad"><div className="container contact-inner"><div><p className="section-label">05 / Get in touch</p><h2>Have an idea?<br /><em>Let&apos;s talk.</em></h2><p className="contact-text">I&apos;m open to conversations about creative projects, collaborations and opportunities.</p><a className="contact-email" href={emailComposeUrl} target="_blank" rel="noreferrer">ceybaseamantha@gmail.com <ArrowUpRight size={20} /></a></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={handleContactSubmit}><div className="form-row"><label><span>Name</span><input name="name" type="text" placeholder="Your name" required /></label><label><span>Email</span><input name="email" type="email" placeholder="you@example.com" required /></label></div><label><span>Message</span><textarea name="message" rows="4" placeholder="Tell me about your idea..." required /></label><button className="button button-primary" type="submit" disabled={contactSending} aria-busy={contactSending}>{contactSending ? 'Sending...' : 'Send message'} <ArrowUpRight size={17} /></button><p className="contact-form-note" aria-live="polite">{contactStatus || 'Your message will be delivered to my email.'}</p><a className="contact-form-fallback" href={contactFallbackUrl} target="_blank" rel="noreferrer">{contactStatus ? 'Open prepared Gmail draft' : 'Or email me directly'}</a></form></div></div></section>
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
