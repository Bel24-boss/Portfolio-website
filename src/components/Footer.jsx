import React, { useEffect, useState } from 'react';

const PRIVACY_TITLE = 'Privacy Policy';
const TERMS_TITLE = 'Terms & Conditions';

function Footer() {
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    if (!activeModal) return undefined;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveModal(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModal]);

  return (
    <>
      <footer className="footer-wrap">
        <div className="footer-links-row">
          <button type="button" className="footer-legal-btn" onClick={() => setActiveModal('terms')}>
            Terms &amp; Conditions
          </button>
          <span className="footer-divider">|</span>
          <button type="button" className="footer-legal-btn" onClick={() => setActiveModal('privacy')}>
            Privacy Policy
          </button>
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com/Bel24-boss"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub"
          >
            <i className="fab fa-github" />
          </a>
          <a
            href="https://wa.me/263771692985"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="WhatsApp"
          >
            <i className="fab fa-whatsapp" />
          </a>
          <a
            href="https://www.linkedin.com/in/believe-zhou-81748b357"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin-in" />
          </a>
        </div>

        <div className="footer-copyright">
          &copy;
          {' '}
          {new Date().getFullYear()}
          {' '}
          BelionX. All rights reserved.
        </div>
      </footer>

      {activeModal && (
        <div
          className="legal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeModal === 'privacy' ? PRIVACY_TITLE : TERMS_TITLE}
          onClick={() => setActiveModal(null)}
        >
          <div className="legal-modal" onClick={(event) => event.stopPropagation()}>
            <div className="legal-modal-header">
              <h3 className="legal-modal-title">
                {activeModal === 'privacy' ? PRIVACY_TITLE : TERMS_TITLE}
              </h3>
              <button type="button" className="legal-close-btn" onClick={() => setActiveModal(null)}>Close</button>
            </div>

            {activeModal === 'privacy' ? (
              <div className="legal-modal-body">
                <p>
                  Your privacy is respected and valued. This portfolio website does not intentionally
                  collect personally identifiable information unless you voluntarily provide it
                  through contact forms or direct communication channels.
                </p>

                <h4>Information Collection</h4>
                <p>
                  Basic analytics tools or server logs may capture anonymized usage data to improve
                  site performance and user experience.
                </p>
                <p>
                  If you choose to contact me, any information you provide (such as your name or
                  email address) will be used solely to respond to your inquiry.
                </p>

                <h4>Third-Party Services</h4>
                <p>
                  This website may contain links to external platforms (such as GitHub or LinkedIn).
                  These platforms operate independently and are governed by their own privacy
                  policies. You are encouraged to review their terms when visiting those sites.
                </p>

                <h4>Data Retention</h4>
                <p>
                  Information you provide directly will be retained only for as long as necessary to
                  fulfill the purpose for which it was submitted.
                </p>

                <h4>Contact</h4>
                <p>
                  For any privacy-related questions or requests, please reach out via the contact
                  section provided on this website.
                </p>
              </div>
            ) : (
              <div className="legal-modal-body">
                <p>
                  Welcome to this portfolio website. By accessing it, you agree to the following
                  terms.
                </p>

                <h4>Acceptable Use</h4>
                <p>
                  You agree to use this site responsibly and not to engage in actions that may harm
                  its performance, security, or accessibility.
                </p>

                <h4>Content Ownership</h4>
                <p>
                  All original content, including projects, code samples, and design elements,
                  belongs to the site owner unless otherwise indicated. Unauthorized use or
                  duplication is not permitted.
                </p>

                <h4>User Responsibilities</h4>
                <p>
                  You must not attempt to exploit vulnerabilities, disrupt services, or use this
                  website for unlawful purposes.
                </p>

                <h4>Third-Party Resources</h4>
                <p>
                  Links to external platforms (e.g., GitHub, LinkedIn) are provided for convenience
                  and are subject to their own terms and policies.
                </p>

                <h4>Updates</h4>
                <p>
                  These terms may be revised periodically. Your continued use of the site
                  constitutes acceptance of any updates.
                </p>

                <h4>Contact</h4>
                <p>
                  For inquiries regarding these terms, please reach out via the contact section.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;
