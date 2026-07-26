import React from 'react';
import '../../static/Hero.css';
import { hero, site } from '../../content.ts';

const Hero = () => (
  <section id="top" className="hero">
    <div className="wrap hero-inner">
      <h1 className="hero-headline">{hero.headline}</h1>
      <p className="hero-subhead">{hero.subhead}</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#contact">
          {hero.primaryCta}
        </a>
        <a className="btn btn-ghost" href="#process">
          {hero.secondaryCta}
        </a>
      </div>
      {site.location ? <p className="hero-meta">Based in {site.location}</p> : null}
    </div>
  </section>
);

export default Hero;
