import React from 'react';
import { FileText } from 'lucide-react';
import { experienceData } from '../data/portfolioData.js';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Experience &amp; Leadership</span>
        <h2 className="heading-section">Roles, Ownership &amp; Initiatives</h2>
        <p className="body-muted">
          Verified research experience and positions of responsibility across
          UNSW Business School, E-Cell VNIT, Hult Prize VNIT, and mentorship.
        </p>
      </div>

      <div className="timeline-wrapper">
        {experienceData.map((item) => (
          <article key={`${item.role}-${item.organization}`} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <h3 className="timeline-role">{item.role}</h3>
            <p className="timeline-org">
              <span>{item.organization}</span>
              <span aria-hidden="true">/</span>
              <span>{item.duration}</span>
              {item.pending && <span className="pending-tag">Pending details</span>}
            </p>
            <p className="timeline-desc">{item.description}</p>
            {item.certificateUrl && (
              <div style={{ marginTop: 12 }}>
                <a
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arya-btn"
                  style={{ fontSize: '0.84rem', padding: '8px 16px' }}
                >
                  <FileText size={15} aria-hidden="true" />
                  {item.certificateLabel || 'View Certificate'}
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
