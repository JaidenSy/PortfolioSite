import React from 'react';
import '../../static/Cards.css';
import { process } from '../../content.ts';

const Process = () => (
  <section id="process" className="section">
    <div className="wrap">
      <h2 className="section-title">How it works</h2>
      <ol className="step-list">
        {process.map((item) => (
          <li className="step" key={item.step}>
            <span className="step-number">{item.step}</span>
            <h3 className="card-title">{item.title}</h3>
            <p className="card-body">{item.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
