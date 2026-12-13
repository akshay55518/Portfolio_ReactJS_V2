import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const marker = window.innerHeight * 0.3;
        const activeSections = links
          .map(({ href }) => document.querySelector(href))
          .filter((section) => section)
          .map((section) => ({ id: section.id, top: section.getBoundingClientRect().top }))
          .filter((section) => section.top <= marker)
          .sort((a, b) => b.top - a.top);

        setActiveSection(activeSections[0]?.id ?? '');
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <header
      className={`site-nav glass${isMenuOpen ? ' menu-open' : ''}`}
      data-layout-anchor-id="nav"
    >
      <a className="brand mono" href="#top" onClick={closeMenu} aria-label="Akshay, home">
        <span className="brand-mark" aria-hidden="true">AE</span>
        <span className="brand-copy">
          <span className="brand-name">akshay<span>.</span>dev</span>
          <span className="brand-role">BACKEND / SAAS</span>
        </span>
      </a>

      <nav
        className={`nav-links${isMenuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        {links.map((link, index) => (
          <a
            className="nav-link mono"
            href={link.href}
            key={link.href}
            onClick={closeMenu}
            aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
          >
            <span className="nav-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="nav-label">{link.label}</span>
            <span className="nav-active-indicator" aria-hidden="true" />
          </a>
        ))}
        <a className="nav-mobile-contact" href="#contact" onClick={closeMenu}>
          Get in touch <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </nav>

      <div className="nav-actions">
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          <span>Let&apos;s talk</span>
          <span className="nav-cta-icon"><ArrowUpRight size={16} aria-hidden="true" /></span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
};

export default NavBar;
