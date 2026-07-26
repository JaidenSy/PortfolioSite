import React from 'react';
import '../../static/Contact.css';
import { contact, site } from '../../content.ts';

const Contact = () => (
  <section id="contact" className="section section-contact">
    <div className="wrap contact-inner">
      <h2 className="section-title">{contact.heading}</h2>
      <p className="contact-body">{contact.body}</p>
      <div className="contact-actions">
        <a className="btn btn-primary" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        {site.showPhone && site.phone ? (
          <a className="btn btn-ghost" href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}>
            {site.phone}
          </a>
        ) : null}
      </div>
    </div>
  </section>
);

export default Contact;
