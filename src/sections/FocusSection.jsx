import React from 'react';
import { Target, Sparkles, TrendingUp, Megaphone, Rocket } from 'lucide-react';
import { focusAreasData } from '../data/portfolioData.js';

const ICONS = { Target, Sparkles, TrendingUp, Megaphone, Rocket };

export default function FocusSection() {
  return (
    <section id="focus" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">How I Build</span>
        <h2 className="heading-section">
          Turning ideas into thoughtful products through strategy, AI &amp; execution.
        </h2>
        <p className="body-muted">
          Core areas where I spend my time learning, building, and leading —
          combining product thinking with business understanding.
        </p>
      </div>

      <div className="focus-list">
        {focusAreasData.map((area) => {
          const Icon = ICONS[area.icon] || Sparkles;
          return (
            <article key={area.title} className="focus-card">
              <div className="focus-icon-wrap" aria-hidden="true">
                <Icon size={24} strokeWidth={2.1} />
              </div>
              <div>
                <h3 className="card-title">{area.title}</h3>
                <p className="body-muted focus-card-desc">{area.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
