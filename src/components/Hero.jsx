import React, { useEffect } from 'react';

const TYPEWRITER_PHRASES = [
  'Software Engineer',
  'AI and ML Developer',
  'Robotics and Automation Enthusiast',
  'Cybersecurity Specialist',
  'Digital Architect',
  "MSU Student '28",
];

function Hero() {
  useEffect(() => {
    // Porting the typewriter animation
    let pi = 0; let ci = 0; let
      del = false;
    const el = document.getElementById('typed-text-react');

    if (!el) return;

    function type() {
      const phrase = TYPEWRITER_PHRASES[pi];
      if (!del) {
        el.textContent = phrase.slice(0, ci + 1);
        if (ci === phrase.length) {
          del = true;
          setTimeout(type, 1800);
          return;
        }
        ci += 1;
      } else {
        el.textContent = phrase.slice(0, ci - 1);
        if (ci === 0) {
          del = false;
          pi = (pi + 1) % TYPEWRITER_PHRASES.length;
        }
        ci -= 1;
      }
      setTimeout(type, del ? 55 : 85);
    }
    type();
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-eyebrow">
          <div className="pulse-ring" />
          Available for Internships & Collaborations
        </div>
        <h1 className="hero-name">
          <span className="line-zhou">BELIEVE</span>
          <span className="line-believe">ZHOU</span>
        </h1>
        <p className="hero-role">
          &gt;
          {' '}
          <span id="typed-text-react" />
          <span className="cursor-blink">|</span>
        </p>
        <p className="hero-tagline">
          Engineering intelligent systems and scalable automation. Specializing in AI & ML,
          Robotics, and Cybersecurity to solve complex, real-world challenges.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn-indigo">
            <i className="fas fa-code" />
            {' '}
            View My Work
          </a>
          <a href="#contact" className="btn-outline">
            <i className="fas fa-paper-plane" />
            {' '}
            Get in Touch
          </a>
          <a href="https://github.com/Bel24-boss" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <i className="fab fa-github" />
            {' '}
            GitHub
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="num">6+</div>
            <div className="label">Real Projects</div>
          </div>
          <div className="stat-item">
            <div className="num">7+</div>
            <div className="label">Technologies</div>
          </div>
          <div className="stat-item">
            <div className="num">&apos;28</div>
            <div className="label">MSU Cohort</div>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="portrait-outer">
          <div className="portrait-glow" />
          <div className="portrait-hexagon" />
          <div className="portrait-card">
            <div className="portrait-img-area">
              <img
                src="/assets/images/portrait/profile.jpg"
                alt="Believe Zhou - Software Engineer"
                style={{
                  width: '100%', height: '100%', objectFit: 'cover', objectPosition: '35% center', transform: 'scale(0.75)', position: 'relative', zIndex: 1,
                }}
              />
              <div className="portrait-bottom">
                {/* Branding removed as requested */}
              </div>
            </div>
          </div>
        </div>
        <div className="float-chip fc-nextjs">
          <div className="extreme-visual">
            <svg viewBox="0 0 40 40" width="28" height="28">
              <path d="M20 2 L35 10 V30 L20 38 L5 30 V10 Z" fill="none" stroke="var(--teal)" strokeWidth="1.5">
                <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="3s" repeatCount="indefinite" />
              </path>
              <path d="M20 8 L30 14 V26 L20 32 L10 26 V14 Z" fill="none" stroke="var(--teal)" strokeWidth="1" opacity="0.5">
                <animateTransform attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="10s" repeatCount="indefinite" />
              </path>
              <circle cx="20" cy="20" r="3" fill="var(--teal)">
                <animate attributeName="r" values="2;4;2" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>
          <span className="chip-label">Robotics and Automation Enthusiast</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;
