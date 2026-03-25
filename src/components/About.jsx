import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const PASSIONS = [
  {
    title: 'AI and ML Developer',
    description: 'Building systems that learn, predict, and reason',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80',
    alt: 'AI',
    fallbackIcon: 'fas fa-brain',
  },
  {
    title: 'Cloud Computing',
    description: 'Scalable, resilient infrastructure at global scale',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80',
    alt: 'Cloud',
    fallbackIcon: 'fas fa-cloud',
  },
  {
    title: 'Blockchain',
    description: 'Decentralized trust and transparent systems',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80',
    alt: 'Blockchain',
    fallbackIcon: 'fas fa-link',
  },
  {
    title: 'Robotics and Automation Enthusiast',
    description: 'Systems that work intelligently without intervention',
    image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80',
    alt: 'Robotics',
    fallbackIcon: 'fas fa-robot',
  },
];

function PassionIcon({ image, alt, fallbackIcon }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!image || imageFailed) {
    return <i className={fallbackIcon} aria-hidden="true" />;
  }

  return (
    <img
      src={image}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setImageFailed(true)}
    />
  );
}

PassionIcon.propTypes = {
  image: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  fallbackIcon: PropTypes.string.isRequired,
};

function About() {
  useEffect(() => {
    // Porting the counter animation
    const counters = document.querySelectorAll('.counter');
    const options = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = +el.dataset.target;
          let count = 0;
          const step = Math.ceil(target / 100);
          const timer = setInterval(() => {
            count += step;
            if (count >= target) {
              el.textContent = `${target}+`;
              clearInterval(timer);
            } else {
              el.textContent = `${count}+`;
            }
          }, 20);
          observer.unobserve(el);
        }
      });
    }, options);
    counters.forEach((c) => observer.observe(c));
  }, []);

  const toggleExpand = (id) => {
    const el = document.getElementById(id);
    const btn = document.getElementById(`${id}-btn`);
    if (el) {
      const isVisible = el.style.display === 'block';
      el.style.display = isVisible ? 'none' : 'block';
      if (btn) btn.classList.toggle('open', !isVisible);
    }
  };

  return (
    <section className="about-section section-pad" id="about">
      <div className="container-fluid px-md-5 px-4">
        <div className="about-grid">
          <div className="reveal-left">
            <div className="eyebrow">About Me</div>
            <h2 className="section-title">
              THE ENGINE
              <span className="grad-indigo">BEHIND</span>
              {' '}
              THE CODE
            </h2>
            <div className="section-rule" />
            <p className="lead-text mb-4" style={{ fontSize: '1.15rem', color: 'var(--text)', opacity: 0.9 }}>
              I am a proactive Software Engineering student at Midlands State University with a
              profound interest in
              <strong>Robotics, AI, and Cybersecurity.</strong>
              My journey is defined by a relentless drive to bridge the gap between abstract
              problems and elegant, scalable solutions.
            </p>

            <div
              className="about-actions"
              style={{
                display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '1.25rem',
              }}
            >
              <a
                href="/assets/cv/Bel_Resume.pdf"
                download="Bel_Resume.pdf"
                className="btn-indigo"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <i className="fas fa-file-download" />
                Download CV
              </a>
              <span style={{ alignSelf: 'center', color: 'var(--muted)', fontSize: '0.95rem' }}>
                Click to download my CV.
              </span>
            </div>

            <div className="about-counters">
              <div className="counter-item">
                <div className="counter" data-target="3">0+</div>
                <div className="label">Major Specializations</div>
              </div>
              <div className="counter-item">
                <div className="counter" data-target="15">0+</div>
                <div className="label">Tech Stacks Explored</div>
              </div>
              <div className="counter-item">
                <div className="counter" data-target="500">0+</div>
                <div className="label">GitHub Commits</div>
              </div>
            </div>

            <div className="expandable-wrap mt-5">
              <button
                type="button"
                className="expand-trigger"
                id="moreAbout-btn"
                onClick={() => toggleExpand('moreAbout')}
              >
                <i className="fas fa-user-circle" />
                More About Me — Philosophy & Drive
                <i className="fas fa-chevron-down trigger-icon" />
              </button>
              <div className="expand-content" id="moreAbout">
                <p>
                  My passion isn&apos;t just technical — it&apos;s deeply human. I believe
                  technology should be intuitive, accessible, and solve real problems that real
                  people face every day.
                </p>
                <blockquote>
                  &quot;Every line of code is an opportunity to close the distance between a
                  problem and a solution.&quot;
                </blockquote>
                <p>
                  I am intensely curious about the emerging frontiers of AI and Robotics, building
                  projects that apply these concepts to local contexts.
                </p>
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div className="eyebrow">Passions</div>
            <h3
              className="mb-4"
              style={{
                fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)',
              }}
            >
              Technologies I&apos;m Passionate About
            </h3>
            <div className="passion-cards">
              {PASSIONS.map((passion) => (
                <div key={passion.title} className="passion-card">
                  <span className="passion-icon">
                    <PassionIcon
                      image={passion.image}
                      alt={passion.alt}
                      fallbackIcon={passion.fallbackIcon}
                    />
                  </span>
                  <div className="passion-name">{passion.title}</div>
                  <div className="passion-desc">{passion.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
