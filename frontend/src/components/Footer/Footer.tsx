import React from 'react';
import '../../static/Footer.css';
import { site } from '../../content.ts';

const Footer = () => (
  <footer className="footer">
    <div className="wrap footer-inner">
      <p className="footer-name">
        {site.name} — {site.role}
      </p>
      <p className="footer-links">
        <a href={`mailto:${site.email}`}>Email</a>
        {site.github ? (
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        ) : null}
        {site.linkedin ? (
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        ) : null}
      </p>
    </div>
  </footer>
);

export default Footer;
