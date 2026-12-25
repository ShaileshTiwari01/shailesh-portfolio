import React from 'react';
import { aboutData } from '../data/portfolioData.js';

export default function AboutSection() {
  return (
    <section id="about" className="section-card">
      <div className="about-grid">
        <div className="about-left">
          <div>
            <span className="section-eyebrow">About Me</span>
            <h2 className="about-name-title">
              <span>I’m</span> {aboutData.displayName}
            </h2>
            <p className="about-role-sub">{aboutData.subtitle}</p>
          </div>

          <div className="about-highlights">
            {aboutData.highlights.map((item) => (
              <div key={item.value} className="highlight-box">
                <p className="highlight-value">{item.value}</p>
                <p className="highlight-label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="about-bio-stack">
            <p className="about-bio-lead">{aboutData.bioLead}</p>
            {aboutData.bioParagraphs.map((para) => (
              <p key={para} className="body-muted">
                {para}
              </p>
            ))}
          </div>

          <dl className="detail-list">
            {aboutData.details.map((row) => (
              <div key={row.label} className="detail-row">
                <dt className="detail-label">{row.label}</dt>
                <dd className="detail-value">
                  {row.value}{' '}
                  {row.pending && (
                    <span className="pending-tag" style={{ marginLeft: 4 }}>
                      Pending
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
