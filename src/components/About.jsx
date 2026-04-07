import React, { useEffect } from 'react';
import resumeUrl from '../../assets/cv/Believe_Resume.pdf';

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
            <p className="lead-text mb-4">
              As a software engineer, I thrive on turning complex problems into clean, efficient,
              and scalable solutions. Excellence in execution defines my approach. I have a
              profound interest in
              {' '}
              <strong>robotics, AI, and cybersecurity.</strong>
              {' '}
              I turn complexity into clarity, building solutions that are not just functional, but
              architecturally sound and future-ready.
            </p>

            <div className="about-actions">
              <a
                href={resumeUrl}
                download="Believe_Resume.pdf"
                className="btn-indigo"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <i className="fas fa-file-download" />
                Download CV
              </a>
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
                More About Me - Philosophy and Drive
                <i className="fas fa-chevron-down trigger-icon" />
              </button>
              <div className="expand-content" id="moreAbout">
                <p>
                  My passion is not just technical; it is deeply human. I believe technology
                  should be intuitive, accessible, and built to solve real problems people face
                  every day.
                </p>
                <blockquote>
                  &quot;Every line of code is an opportunity to close the distance between a
                  problem and a solution.&quot;
                </blockquote>
                <p>
                  I am intensely curious about the emerging frontiers of AI and robotics, building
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
                fontFamily: 'var(--font-display)', fontWeight: 650, fontSize: '1.1rem', color: 'var(--text)',
              }}
            >
              Technologies I&apos;m Passionate About
            </h3>
            <div className="passion-cards">
              <div className="passion-card">
                <span className="passion-icon">
                  <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80" alt="AI" />
                </span>
                <div className="passion-name">AI and ML Developer</div>
                <div className="passion-desc">Building systems that learn, predict, and reason</div>
              </div>
              <div className="passion-card">
                <span className="passion-icon">
                  <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80" alt="Cloud" />
                </span>
                <div className="passion-name">Cloud Computing</div>
                <div className="passion-desc">Scalable, resilient infrastructure at global scale</div>
              </div>
              <div className="passion-card">
                <span className="passion-icon">
                  <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80" alt="Blockchain" />
                </span>
                <div className="passion-name">Blockchain</div>
                <div className="passion-desc">Decentralized trust and transparent systems</div>
              </div>
              <div className="passion-card">
                <span className="passion-icon">
                  <img src="https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=120&q=80" alt="Robotics" />
                </span>
                <div className="passion-name">Robotics and Automation Enthusiast</div>
                <div className="passion-desc">Systems that work intelligently without intervention</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
