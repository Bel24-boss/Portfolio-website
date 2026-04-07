import React, { useState } from 'react';
import PropTypes from 'prop-types';

function CertificateIcon({ icon }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!icon || imageFailed) {
    return <i className="fas fa-certificate" aria-hidden="true" />;
  }

  return (
    <img
      src={icon.src}
      alt={icon.alt}
      loading="lazy"
      decoding="async"
      style={icon.style || {}}
      onError={() => setImageFailed(true)}
    />
  );
}

CertificateIcon.propTypes = {
  icon: PropTypes.shape({
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    style: PropTypes.object,
  }),
};

CertificateIcon.defaultProps = {
  icon: null,
};

const CERTIFICATIONS = [
  {
    title: 'Diploma in Python Programming',
    issuer: 'Certification Authority',
    year: '2024',
    description: 'Professional certification demonstrating expertise in Python programming and software development.',
    icon: {
      src: 'https://img.icons8.com/fluency/48/python.png',
      alt: 'Python',
    },
    tags: ['Python', 'Programming', 'Software Development'],
    file: '/assets/certifications/Diploma in Python Programming.pdf',
  },
  {
    title: 'Oracle Cloud Infrastructure 2024 AI Foundations Associate',
    issuer: 'Oracle',
    year: '2024',
    description: 'Expertise in Oracle Cloud AI concepts, Oracle Cloud Infrastructure, and AI Foundation principles.',
    icon: {
      src: '/assets/images/oracle_logo.svg',
      alt: 'Oracle',
      style: { transform: 'scale(1.8)' },
    },
    tags: ['AI', 'Cloud', 'Oracle'],
    files: [
      { label: 'CIAIF25', url: '/assets/certifications/Oracle CIAIF25.pdf' },
      { label: 'ORACLE', url: '/assets/certifications/ORACLE.pdf' },
    ],
  },
  {
    title: 'Advanced Diploma in Database Systems',
    issuer: 'Database Systems Institute',
    year: '2025',
    description: 'Advanced certification in database design, management, and optimization techniques.',
    icon: {
      src: 'https://img.icons8.com/fluency/48/database.png',
      alt: 'Database systems',
    },
    tags: ['Database', 'SQL', 'Systems Design'],
    file: '/assets/certifications/Advanced Diploma in Database Systems.pdf',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'Data Science Academy',
    year: '2024',
    description: 'Comprehensive certification in data science methodologies and analytical techniques.',
    icon: {
      src: 'https://img.icons8.com/fluency/48/combo-chart.png',
      alt: 'Data analytics',
    },
    tags: ['Data Science', 'Analytics', 'Methodology'],
    file: '/assets/certifications/Data Science & Analytics.pdf',
  },
];

function Certifications() {
  return (
    <section className="certs-section section-pad" id="certifications">
      <div className="container-fluid px-md-5 px-4">
        <div className="certs-intro reveal mb-5">
          <div className="eyebrow">Credentials</div>
          <h2 className="section-title">
            PROFESSIONAL
            <span className="grad-amber">CERTIFICATIONS</span>
          </h2>
          <div className="section-rule" />
          <p className="lead-text">
            Verified learning milestones that back my practical skills in AI, cybersecurity, and
            cloud systems.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="cert-card reveal">
              <div className="cert-top">
                <div className="cert-icon">
                  <CertificateIcon icon={cert.icon} />
                </div>
                <div>
                  <div className="cert-meta">
                    {cert.issuer}
                    {' '}
                    &middot;
                    {' '}
                    {cert.year}
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                </div>
              </div>
              <p className="cert-desc">{cert.description}</p>
              <div className="cert-tags">
                {cert.tags.map((tag) => (
                  <span key={tag} className="cert-tag">{tag}</span>
                ))}
              </div>
              <div className="cert-actions" style={cert.files ? { display: 'flex', flexWrap: 'wrap', gap: '8px' } : undefined}>
                {cert.files ? (
                  cert.files.map((f) => (
                    <React.Fragment key={f.label}>
                      <a href={f.url} target="_blank" rel="noopener noreferrer">
                        View
                        {' '}
                        {f.label}
                      </a>
                      <a href={f.url} download>
                        Download
                        {' '}
                        {f.label}
                      </a>
                    </React.Fragment>
                  ))
                ) : (
                  <>
                    <a href={cert.file} target="_blank" rel="noopener noreferrer">
                      View PDF
                    </a>
                    <a href={cert.file} download>
                      Download
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
