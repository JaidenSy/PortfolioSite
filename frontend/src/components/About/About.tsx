import React from 'react';
import '../../static/About.css';
import { about } from '../../content.ts';

const About = () => (
  <section id="about" className="section">
    <div className="wrap about-grid">
      <div className="about-text">
        <h2 className="section-title">{about.heading}</h2>
        {about.body.map((paragraph) => (
          <p className="about-paragraph" key={paragraph.slice(0, 32)}>
            {paragraph}
          </p>
        ))}
      </div>
      <div className="about-photo">
        <img src={about.photo} alt={about.photoAlt} />
      </div>
    </div>
  </section>
);

export default About;
