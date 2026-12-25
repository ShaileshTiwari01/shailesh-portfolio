import React from 'react';
import { Award, Download, ExternalLink } from 'lucide-react';
import { achievementsData } from '../data/portfolioData.js';

export default function AchievementsSection() {
  if (!achievementsData.length) return null;

  return (
    <section id="achievements" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Achievements &amp; Certificates</span>
        <h2 className="heading-section">Verified Recognition &amp; Credentials</h2>
        <p className="body-muted">
          Hover or focus any card for details, or open and download the verified
          document directly.
        </p>
      </div>

      <div className="flip-grid">
        {achievementsData.map((item) => (
          <div key={item.title} className="flip-card-wrap">
            <div className="flip-box" tabIndex={0}>
              <div className="flip-box-inner">
                <div className="flip-face">
                  <Award size={28} strokeWidth={2} aria-hidden="true" />
                  <span className="sidebar-meta-label" style={{ marginTop: 6 }}>
                    {item.year}
                  </span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="body-muted" style={{ fontSize: '0.94rem' }}>
                    {item.subtitle}
                  </p>
                </div>
                <div className="flip-face flip-back">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="body-muted" style={{ fontSize: '0.9rem' }}>
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>

            {item.url && (
              <div className="cert-actions-row">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arya-btn"
                  style={{ fontSize: '0.84rem', padding: '9px 15px' }}
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  View
                </a>
                <a
                  href={item.url}
                  download
                  className="arya-btn"
                  style={{ fontSize: '0.84rem', padding: '9px 15px' }}
                >
                  <Download size={14} aria-hidden="true" />
                  Download
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
