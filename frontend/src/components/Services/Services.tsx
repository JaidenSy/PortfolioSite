import React from 'react';
import '../../static/Cards.css';
import { services } from '../../content.ts';

const Services = () => (
  <section id="services" className="section section-alt">
    <div className="wrap">
      <h2 className="section-title">What I build</h2>
      <div className="card-grid">
        {services.map((service) => (
          <article className="card" key={service.title}>
            <h3 className="card-title">{service.title}</h3>
            <p className="card-body">{service.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
