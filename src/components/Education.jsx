import React, { useEffect } from 'react';

const PROGRESS_CIRCUMFERENCE = 327;

const PROFICIENCY_LEVELS = [
  {
    title: 'Algorithm Design',
    value: 85,
    tone: 'meter-indigo',
    description: 'Problem solving, data structures, and optimization strategy.',
  },
  {
    title: 'Full-Stack Development',
    value: 80,
    tone: 'meter-sunset',
    description: 'Frontend, backend, and production-focused implementation.',
  },
  {
    title: 'AI/ML Implementation',
    value: 75,
    tone: 'meter-teal',
    description: 'Model integration, experimentation, and applied automation.',
  },
];

function Education() {
  useEffect(() => {
    const meterCards = document.querySelectorAll('.meter-card-item');

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const ring = e.target.querySelector('.meter-circle-progress');

          if (ring) {
            const progress = Number(ring.dataset.progress || 0);
            ring.style.strokeDashoffset = `${PROGRESS_CIRCUMFERENCE * (1 - (progress / 100))}`;
          }

          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.35 });

    meterCards.forEach((card) => obs.observe(card));

    return () => obs.disconnect();
  }, []);

  return (
    <section className="education-section section-pad" id="education">
      <div className="container-fluid px-md-5 px-4">
        <div className="edu-layout">
          <div className="reveal-left">
            <div className="eyebrow">Academic Path</div>
            <h2 className="section-title">
              EDUCATION &
              <span className="grad-indigo">EXPERIENCE</span>
            </h2>
            <div className="section-rule" />

            <div className="timeline-track">
              <div className="edu-item">
                <div className="edu-dot" />
                <div className="edu-date">2024 - Present</div>
                <div className="edu-inst">Midlands State University</div>
                <div className="edu-degree">BSc Hons Computer Science</div>
                <div className="edu-detail">
                  Focused on object-oriented programming, data structures, algorithms, and software
                  engineering principles. Maintaining excellence in both theory and practical
                  application.
                </div>
              </div>
              <div className="edu-item">
                <div className="edu-dot" />
                <div className="edu-date">2023 - 2024</div>
                <div className="edu-inst">freeCodeCamp Bootcamp</div>
                <div className="edu-degree">Certified Full-Stack Development Prep - freeCodeCamp Curriculum</div>
                <div className="edu-detail">Full-stack developer training with hands-on project experience.</div>
              </div>
            </div>
          </div>

          <div className="reveal-right">
            <div className="edu-right">
              <div className="skill-meter-card">
                <h3 className="meter-title">
                  <i className="fas fa-chart-line" />
                  {' '}
                  Proficiency Levels
                </h3>
                <div className="meter-grid">
                  {PROFICIENCY_LEVELS.map((level, index) => (
                    <article key={level.title} className={`meter-card-item ${level.tone}`}>
                      <div className="meter-card-kicker">
                        0
                        {index + 1}
                      </div>
                      <div className="meter-circle-wrap">
                        <svg className="meter-circle" viewBox="0 0 120 120" aria-hidden="true">
                          <circle className="meter-circle-track" cx="60" cy="60" r="52" />
                          <circle
                            className="meter-circle-progress"
                            cx="60"
                            cy="60"
                            r="52"
                            data-progress={level.value}
                            strokeDasharray={PROGRESS_CIRCUMFERENCE}
                            strokeDashoffset={PROGRESS_CIRCUMFERENCE}
                          />
                        </svg>
                        <div className="meter-circle-value">
                          <strong>
                            {level.value}
                            %
                          </strong>
                          <span>proficiency</span>
                        </div>
                      </div>
                      <h4 className="meter-card-title">{level.title}</h4>
                      <p className="meter-card-text">{level.description}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="philosophy-card">
                <span className="quote-mark">&quot;</span>
                <p>
                  Knowledge is not a static pool, but a flowing river. My education is a
                  continuous process of unlearning the inefficient and mastering the
                  state-of-the-art.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
