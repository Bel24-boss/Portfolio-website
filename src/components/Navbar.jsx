import React, { useState } from 'react';
import PropTypes from 'prop-types';

function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="nav-wrap" id="navbar">
        <a href="#hero" className="nav-logo">
          <svg viewBox="0 0 120 120">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g className="orbital-ring-1">
              <circle cx="60" cy="60" r="45" fill="none" stroke="var(--indigo)" strokeWidth="1" strokeDasharray="15 10" opacity="0.4" />
              <circle cx="25" cy="60" r="3" fill="var(--teal)" />
              <circle cx="95" cy="60" r="3" fill="var(--teal)" />
              <circle cx="60" cy="25" r="3" fill="var(--amber)" />
            </g>

            <g className="orbital-ring-2">
              <circle cx="60" cy="60" r="28" fill="none" stroke="var(--amber)" strokeWidth="2" strokeDasharray="8 6 15 4" opacity="0.8" />
              <polygon points="60,28 64,32 60,36 56,32" fill="var(--rose)" />
              <polygon points="60,84 64,88 60,92 56,88" fill="var(--rose)" />
              <polygon points="32,60 36,64 32,68 28,64" fill="var(--rose)" />
              <polygon points="88,60 92,64 88,68 84,64" fill="var(--rose)" />
            </g>

            <circle cx="60" cy="60" r="20" className="core-pulse" style={{ transition: 'all 0.3s' }} />
            <circle cx="60" cy="60" r="16" fill="var(--ink)" stroke="var(--text)" strokeWidth="1" />

            <path d="M 60 16 L 60 40" stroke="var(--teal)" strokeWidth="1.5" />
            <path d="M 60 104 L 60 80" stroke="var(--teal)" strokeWidth="1.5" />
            <path d="M 21 38 L 44 49" stroke="var(--teal)" strokeWidth="1.5" />
            <path d="M 99 82 L 76 71" stroke="var(--teal)" strokeWidth="1.5" />
            <path d="M 21 82 L 44 71" stroke="var(--teal)" strokeWidth="1.5" />
            <path d="M 99 38 L 76 49" stroke="var(--teal)" strokeWidth="1.5" />

            <text x="60" y="70" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-display)" fontSize="30" fontWeight="900" letterSpacing="2" style={{ textShadow: '0 0 10px var(--text)' }}>BZ</text>
          </svg>
        </a>

        <ul className="nav-items" id="navLinks">
          <li><a href="#about" data-section="about">About</a></li>
          <li><a href="#skills" data-section="skills">Skills</a></li>
          <li><a href="#projects" data-section="projects">Projects</a></li>
          <li><a href="#certifications" data-section="certifications">Certifications</a></li>
          <li><a href="#education" data-section="education">Education</a></li>
          <li><a href="#contact" className="nav-cta-btn">Contact</a></li>
        </ul>
        <div className="nav-actions">
          <button type="button" className="theme-toggle" id="themeToggle" onClick={toggleTheme} aria-label="Toggle Theme">
            <i className={`fas fa-${theme === 'light' ? 'sun' : 'moon'}`} />
          </button>
          <button type="button" className="hamburger" id="hamburger" onClick={toggleMenu} aria-label="Menu">
            <i className="fas fa-bars" />
          </button>
        </div>
      </nav>

      <div className={`mobile-overlay ${isOpen ? 'open' : ''}`} id="mobileOverlay">
        <button type="button" className="mobile-close" id="mobileClose" onClick={toggleMenu} aria-label="Close menu"><i className="fas fa-times" /></button>
        <a href="#about" onClick={toggleMenu}>About</a>
        <a href="#skills" onClick={toggleMenu}>Skills</a>
        <a href="#projects" onClick={toggleMenu}>Projects</a>
        <a href="#certifications" onClick={toggleMenu}>Certifications</a>
        <a href="#education" onClick={toggleMenu}>Education</a>
        <a href="#contact" className="nav-cta-btn" onClick={toggleMenu}>Contact</a>
        <button type="button" className="theme-toggle mobile-theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
          <i className={`fas fa-${theme === 'light' ? 'sun' : 'moon'}`} />
        </button>
      </div>
    </>
  );
}

Navbar.propTypes = {
  theme: PropTypes.string.isRequired,
  toggleTheme: PropTypes.func.isRequired,
};

export default Navbar;
