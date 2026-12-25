import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { writingData } from '../data/portfolioData.js';

export default function WritingSection() {
  if (!writingData.length) return null;

  return (
    <section id="writing" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Writing &amp; Series</span>
        <h2 className="heading-section">Ideas, Breakdowns &amp; Content Initiatives</h2>
        <p className="body-muted">
          Educational marketing breakdowns and AI-assisted editorial initiatives
          exploring brands, strategy, and content systems.
        </p>
      </div>

      <div className="writing-grid">
        {writingData.map((item) => (
          <article key={item.id} className="dashed-card writing-card">
            <div className="writing-card-top">
              <span className="focus-icon-wrap" aria-hidden="true">
                <BookOpen size={22} strokeWidth={2.1} />
              </span>
              {item.status && <span className="pending-tag">{item.status}</span>}
            </div>

            <div>
              <span className="sidebar-meta-label">{item.format}</span>
              <h3 className="card-title" style={{ marginTop: 4 }}>
                {item.title}
              </h3>
              <p className="body-muted" style={{ marginTop: 8, fontSize: '0.96rem' }}>
                {item.description}
              </p>
            </div>

            {item.url && (
              <div style={{ marginTop: 'auto', paddingTop: 10 }}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arya-btn"
                  style={{ fontSize: '0.9rem', padding: '10px 18px' }}
                >
                  {item.urlLabel || 'Explore Series'}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
