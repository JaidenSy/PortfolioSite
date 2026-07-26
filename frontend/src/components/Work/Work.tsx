import React from 'react';
import '../../static/Cards.css';
import { work } from '../../content.ts';

/**
 * Renders nothing at all when there is no real work to show. An empty section
 * with a heading over blank space reads worse than no section.
 */
const Work = () => {
  if (work.length === 0) return null;

  return (
    <section id="work" className="section section-alt">
      <div className="wrap">
        <h2 className="section-title">Recent work</h2>
        <div className="card-grid">
          {work.map((item) => (
            <article className="card card-work" key={item.title}>
              {item.image ? (
                <img className="card-image" src={item.image} alt={item.title} />
              ) : null}
              <div className="card-work-body">
                <p className="card-eyebrow">{item.type}</p>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-body">{item.description}</p>
                {item.liveLink || item.repoLink ? (
                  <p className="card-links">
                    {item.liveLink ? (
                      <a href={item.liveLink} target="_blank" rel="noopener noreferrer">
                        Visit site
                      </a>
                    ) : null}
                    {item.repoLink ? (
                      <a href={item.repoLink} target="_blank" rel="noopener noreferrer">
                        Source
                      </a>
                    ) : null}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
