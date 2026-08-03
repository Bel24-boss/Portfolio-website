import React, { useState } from 'react';
import PropTypes from 'prop-types';

const GITHUB_PROFILE_URL = 'https://github.com/Bel24-boss';

const PROJECTS = [
  {
    name: 'Smart Voice-Powered Task Manager',
    category: 'AI / PRODUCTIVITY',
    icon: 'fa-microphone-alt',
    image: 'https://cdn.pixabay.com/photo/2023/11/01/12/17/neon-8357445_1280.jpg',
    color: 'var(--amber)',
    description: 'Converts spoken words into text instantly using speech recognition. Allows quick task creation without typing and stores tasks in a local database for offline access.',
    tags: ['JavaScript', 'Web Speech API', 'Local Storage', 'React'],
    features: ['Voice Recognition', 'Offline Access', 'Task Management', 'Hands-free Operation'],
    github: 'https://github.com/Bel24-boss/Voice-Based-Task-Manager-Application.git',
    demo: '#',
  },
  {
    name: 'SmartTuck Inventory Manager',
    category: 'INVENTORY / RETAIL',
    icon: 'fa-boxes',
    image: '/assets/images/projects/smarttuck_icon.png',
    color: 'var(--indigo-lt)',
    description: 'Revolutionary inventory management system for tuckshops and scalable supermarkets. Automatically records sales, updates stock in real-time, and provides accessible remote analytics.',
    tags: ['Inventory', 'Retail', 'Analytics'],
    features: ['Real-time Sales Tracking', 'Automated Stock Updates', 'Remote Analytics', 'Low-stock Notifications'],
    github: 'https://github.com/Bel24-boss/SmartTuck-Inventory-Manager.git',
    demo: '#',
  },
  {
    name: 'Cyber Sentinel',
    category: 'CYBERSECURITY',
    icon: 'fa-user-shield',
    image: '/assets/images/projects/cyber_sentinel.png',
    color: 'var(--rose)',
    description: 'Intrusion Detection System (IDS) that monitors network traffic for suspicious activity and known vulnerabilities.',
    tags: ['Python', 'Scapy', 'Nmap API'],
    features: ['Packet Analysis', 'Vulnerability Scanning', 'Alert System'],
    github: '#',
    demo: '#',
  },
  {
    name: 'Bot-Matrix Automation',
    category: 'ROBOTICS',
    icon: 'fa-robot',
    image: '/assets/images/projects/bot_matrix.png',
    color: 'var(--teal)',
    description: 'Distributed control system for autonomous warehouse robots utilizing ROS and swarm intelligence algorithms.',
    tags: ['C++', 'ROS', 'Python'],
    features: ['Swarm Coordination', 'Path Planning', 'Obstacle Avoidance'],
    github: '#',
    demo: '#',
  },
  {
    name: 'MODAI \u2013 Multi Organ Diagnosis AI',
    category: 'AI / HEALTHCARE',
    icon: 'fa-laptop-medical',
    image: '/assets/images/projects/modai_icon.png',
    color: 'var(--rose)',
    description: 'An advanced Machine Learning system interpreting MRI and medical scans to detect hidden abnormalities and recommend proven, data-driven treatments for enhanced patient care.',
    tags: ['Machine Learning', 'Healthcare', 'Computer Vision'],
    features: ['Anomaly Detection', 'Pattern Recognition', 'Treatment Recommendations'],
    github: 'https://github.com/Bel24-boss/MODAI-',
    demo: '#',
  },
  {
    name: 'MUKANDO FINANCIAL NETWORK',
    category: 'FINTECH / AUTOMATION',
    icon: 'fa-wallet',
    image: '/assets/images/projects/mukando_icon.png',
    color: 'var(--amber)',
    description: 'Redefines how communities save and grow wealth. Through intelligent automation and secure fund management, it turns informal contributions into a powerful, transparent financial network.',
    tags: ['Fintech', 'Finance Automation', 'Data-Driven'],
    features: ['Secure Fund Management', 'Transparent Tracking', 'Intelligent Automation'],
    github: '#',
    demo: '#',
  },
];

function ProjectLink({
  href, iconClass, children, fallbackLabel,
}) {
  const isAvailable = href && href !== '#';

  if (!isAvailable) {
    return (
      <span className="proj-link is-disabled" aria-disabled="true">
        <i className={iconClass} aria-hidden="true" />
        {' '}
        {fallbackLabel}
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="proj-link">
      <i className={iconClass} aria-hidden="true" />
      {' '}
      {children}
    </a>
  );
}

function ProjectCard({ project, index }) {
  const [showFeatures, setShowFeatures] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="proj-card reveal" data-num={`0${index + 1}`}>
      <div className="proj-thumb">
        <div className="proj-thumb-bg" />
        <div className="proj-thumb-pattern" />
        {project.image && !imageFailed ? (
          <img
            src={project.image}
            alt={project.name}
            className="proj-thumb-icon"
            style={{
              width: '90px', height: '90px', objectFit: 'contain', filter: `drop-shadow(0 0 25px ${project.color})`,
            }}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <i className={`fas ${project.icon} proj-thumb-icon`} style={{ color: project.color }} />
        )}
        <div className="proj-cat-tag">{project.category}</div>
      </div>
      <div className="proj-body">
        <h4 className="proj-name">{project.name}</h4>
        <p className="proj-desc">{project.description}</p>
        <div className="proj-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="proj-tag">{tag}</span>
          ))}
        </div>

        <div className="proj-features">
          <button type="button" className={`feat-btn ${showFeatures ? 'open' : ''}`} onClick={() => setShowFeatures(!showFeatures)}>
            <i className="fas fa-list-ul" />
            {' '}
            {showFeatures ? 'Hide Features' : 'Key Features'}
            <i className={`fas fa-chevron-${showFeatures ? 'up' : 'down'} arr`} />
          </button>
          {showFeatures && (
            <ul className="feat-list" style={{ display: 'block' }}>
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="proj-links">
          <ProjectLink href={project.github} iconClass="fab fa-github" fallbackLabel="Source Pending">
            Source
          </ProjectLink>
          <ProjectLink href={project.demo} iconClass="fas fa-external-link-alt" fallbackLabel="Demo Pending">
            Live Demo
          </ProjectLink>
        </div>
      </div>
    </div>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    image: PropTypes.string,
    color: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    features: PropTypes.arrayOf(PropTypes.string).isRequired,
    github: PropTypes.string.isRequired,
    demo: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

ProjectLink.propTypes = {
  href: PropTypes.string.isRequired,
  iconClass: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  fallbackLabel: PropTypes.string.isRequired,
};

function Projects() {
  return (
    <section className="projects-section section-pad" id="projects">
      <div className="container-fluid px-md-5 px-4">
        <div className="projects-intro reveal mb-5">
          <div className="eyebrow">Portfolio</div>
          <h2 className="section-title">
            SELECTED
            <span className="grad-indigo">WORKS</span>
          </h2>
          <div className="section-rule" />
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>

        <div className="projects-more reveal">
          <p>
            Looking for more? I have dozens of smaller experiments and deep-dives on my GitHub
            profile.
          </p>
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn-indigo">
            Explore All Projects
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
