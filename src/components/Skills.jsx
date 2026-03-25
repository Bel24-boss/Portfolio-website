import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    image: 'https://img.icons8.com/fluency/96/source-code.png',
    alt: 'Programming languages',
    fallbackIcon: 'fas fa-code-branch',
    summary: 'Core languages used to build performant, maintainable software.',
    skills: ['Python', 'Java', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'C++', 'HTML5/CSS3'],
  },
  {
    title: 'Frameworks & Libraries',
    image: 'https://img.icons8.com/fluency/96/web.png',
    alt: 'Frameworks and libraries',
    fallbackIcon: 'fas fa-layer-group',
    summary: 'Modern UI and application tooling for production-ready delivery.',
    skills: ['React', 'Next.js', 'Vite', 'Bootstrap 5', 'Tailwind', 'Node.js', 'Express', 'Framer Motion'],
  },
  {
    title: 'Tools & Platforms',
    image: 'https://img.icons8.com/fluency/96/toolbox.png',
    alt: 'Tools and platforms',
    fallbackIcon: 'fas fa-toolbox',
    summary: 'The systems and platforms behind collaboration, shipping, and ops.',
    skills: ['Git / GitHub', 'Docker', 'AWS', 'Firebase', 'Linux (Kali/Ubuntu)', 'VS Code', 'Postman'],
  },
];

const MARQUEE_SKILLS = [
  {
    id: 'python',
    name: 'Python',
    image: 'https://img.icons8.com/fluency/48/python.png',
    fallbackIcon: 'fab fa-python',
  },
  {
    id: 'react',
    name: 'React',
    image: 'https://img.icons8.com/color/48/react-native.png',
    fallbackIcon: 'fab fa-react',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    image: 'https://img.icons8.com/fluency/48/nextjs.png',
    fallbackIcon: 'fas fa-layer-group',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    image: 'https://img.icons8.com/fluency/48/cyber-security.png',
    fallbackIcon: 'fas fa-user-shield',
  },
  {
    id: 'robotics',
    name: 'Robotics',
    image: 'https://img.icons8.com/fluency/48/robot-2.png',
    fallbackIcon: 'fas fa-robot',
  },
  {
    id: 'docker',
    name: 'Docker',
    image: 'https://img.icons8.com/fluency/48/docker.png',
    fallbackIcon: 'fab fa-docker',
  },
  {
    id: 'aws',
    name: 'AWS',
    image: 'https://img.icons8.com/color/48/amazon-web-services.png',
    fallbackIcon: 'fab fa-aws',
  },
  {
    id: 'cloud',
    name: 'Cloud',
    image: 'https://img.icons8.com/color/48/cloud.png',
    fallbackIcon: 'fas fa-cloud',
  },
];

const MARQUEE_SKILLS_LOOP = [
  ...MARQUEE_SKILLS.map((skill) => ({ ...skill, id: `${skill.id}-a` })),
  ...MARQUEE_SKILLS.map((skill) => ({ ...skill, id: `${skill.id}-b` })),
];

function SkillAsset({
  image, alt, fallbackIcon, className, size,
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!image || imageFailed) {
    return <i className={fallbackIcon} aria-hidden="true" />;
  }

  return (
    <img
      src={image}
      alt={alt}
      className={className}
      style={{ width: size, height: size, objectFit: 'contain' }}
      loading="lazy"
      decoding="async"
      onError={() => setImageFailed(true)}
    />
  );
}

SkillAsset.propTypes = {
  image: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  fallbackIcon: PropTypes.string.isRequired,
  className: PropTypes.string,
  size: PropTypes.string,
};

SkillAsset.defaultProps = {
  className: '',
  size: '24px',
};

function Skills() {
  useEffect(() => {
    // Reveal animation
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 100);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.skills-reveal').forEach((el) => obs.observe(el));
  }, []);

  return (
    <section className="skills-section section-pad" id="skills">
      <div className="container-fluid px-md-5 px-4">
        <div className="skills-intro text-center mb-5 reveal">
          <div className="eyebrow" style={{ justifyContent: 'center' }}>My Expertise</div>
          <h2 className="section-title">
            TECHNICAL
            <span className="grad-amber">ARSENAL</span>
          </h2>
          <div className="section-rule mx-auto" />
        </div>

        <div className="skills-marquee-wrap mb-5">
          <div className="skills-track">
            {MARQUEE_SKILLS_LOOP.map((skill) => (
              <div key={skill.id} className="skill-pill">
                <SkillAsset
                  image={skill.image}
                  alt={skill.name}
                  fallbackIcon={skill.fallbackIcon}
                />
                {skill.name}
              </div>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.title} className="skill-category skills-reveal">
              <div className="cat-header">
                <div className="cat-badge">
                  <SkillAsset
                    image={cat.image}
                    alt={cat.alt}
                    fallbackIcon={cat.fallbackIcon}
                    size="34px"
                  />
                </div>
                <div className="cat-copy">
                  <div className="cat-kicker">
                    {cat.skills.length}
                    {' '}
                    core skills
                  </div>
                  <h3 className="cat-title">{cat.title}</h3>
                  <p className="cat-summary">{cat.summary}</p>
                </div>
              </div>
              <div className="skill-list">
                {cat.skills.map((s) => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="github-banner reveal mt-5">
          <div className="gh-left">
            <h3>OPEN SOURCE CONTRIBUTION</h3>
            <p>
              I believe in the power of open collaboration. I actively maintain various
              repositories and contribute to open-source tools that push the boundaries of
              automation.
            </p>
          </div>
          <div className="gh-stats">
            <div className="gh-stat">
              <div className="n">12+</div>
              <div className="l">Repositories</div>
            </div>
            <div className="gh-stat">
              <div className="n">50+</div>
              <div className="l">Total Commits</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
