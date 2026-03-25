import React from 'react';

const SOCIAL_LINKS = [
  {
    name: 'WhatsApp', icon: 'fab fa-whatsapp', val: '+263 771 692 985', class: 'wa', url: 'https://wa.me/263771692985', available: true,
  },
  {
    name: 'Email', icon: 'fas fa-envelope', val: 'believezhou200@gmail.com', class: 'email', url: 'mailto:believezhou200@gmail.com', available: true,
  },
  {
    name: 'Instagram', icon: 'fab fa-instagram', val: 'believe_zhou01', class: 'ig', url: 'https://instagram.com/believe_zhou01', available: true,
  },
  {
    name: 'Facebook', icon: 'fab fa-facebook-f', val: 'Believe Zhou', class: 'fb', url: 'https://www.facebook.com/believe.zhou.497378', available: true,
  },
  {
    name: 'TikTok', icon: 'fab fa-tiktok', val: '@beltechcypherx9', class: 'tt', url: 'https://www.tiktok.com/@beltechcypherx9?_r=1&_t=ZS-94ySUjG2YiK', available: true,
  },
  {
    name: 'GitHub', icon: 'fab fa-github', val: 'Bel24-boss', class: 'gh', url: 'https://github.com/Bel24-boss', available: true,
  },
];

function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="container-fluid px-md-5 px-4">
        <div className="contact-intro reveal">
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Connect</div>
          <h2 className="section-title">
            START A
            <span className="grad-amber">CONVERSATION</span>
          </h2>
          <div className="section-rule mx-auto" />
          <p>
            Whether you have a question about my projects, want to collaborate on an AI system,
            or just want to say hi — I&apos;m all ears.
          </p>
        </div>

        <form className="contact-form reveal" action="https://formsubmit.co/believezhou200@gmail.com" method="POST">
          <div className="row">
            <div className="col-md-6 mb-3">
              <input type="text" name="name" placeholder="Full Name" required />
            </div>
            <div className="col-md-6 mb-3">
              <input type="email" name="email" placeholder="Email Address" required />
            </div>
          </div>
          <input type="text" name="_subject" placeholder="Subject" className="mb-3" />
          <textarea name="message" placeholder="Your Message" required />
          <input type="hidden" name="_honey" style={{ display: 'none' }} />
          <input type="hidden" name="_template" value="table" />
          <button type="submit" className="btn-indigo mt-3">
            <i className="fas fa-paper-plane" />
            {' '}
            Send Message
          </button>
        </form>

        <div className="contact-grid">
          {SOCIAL_LINKS.map((link) => {
            const cardClassName = `contact-card ${link.class} ${link.available ? '' : 'is-disabled'} reveal`;

            if (!link.available) {
              return (
                <div key={link.name} className={cardClassName} aria-disabled="true">
                  <i className={`${link.icon} cc-icon`} />
                  <span className="cc-name">{link.name}</span>
                  <span className="cc-val">{link.val}</span>
                </div>
              );
            }

            return (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className={cardClassName}>
                <i className={`${link.icon} cc-icon`} />
                <span className="cc-name">{link.name}</span>
                <span className="cc-val">{link.val}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
