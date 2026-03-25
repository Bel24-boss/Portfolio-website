import React from 'react';

function Footer() {
  return (
    <footer className="footer-wrap">
      <div className="footer-left">
        <div className="name">BELIEVE ZHOU</div>
        <div className="tagline">Engineering the Future</div>
      </div>
      <div className="footer-center">
        &copy;
        {' '}
        {new Date().getFullYear()}
        {' '}
        — @BellionX • Zimbabwe
      </div>
      <div className="footer-right" />
    </footer>
  );
}

export default Footer;
