import React from 'react';
import { educationData } from '../data/portfolioData.js';

export default function EducationSection() {
  return (
    <section id="education" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Education</span>
        <h2 className="heading-section">Academic Foundation</h2>
      </div>

      <div className="timeline-wrapper">
        {educationData.map((item) => (
          <article key={item.institution} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <h3 className="timeline-role">{item.degree}</h3>
            <p className="timeline-org">
              <span>{item.institution}</span>
              <span aria-hidden="true">/</span>
              <span>{item.duration}</span>
              {item.pending && <span className="pending-tag">Dates pending</span>}
            </p>
            <p className="timeline-desc">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
