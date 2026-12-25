import React from 'react';
import { skillsData } from '../data/portfolioData.js';

export default function SkillsSection() {
  return (
    <section id="skills" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Skills &amp; Expertise</span>
        <h2 className="heading-section">Product, Strategy &amp; Builder Toolkit</h2>
        <p className="body-muted">
          Core capabilities across product management, strategy, marketing, AI
          product building, and modern builder platforms.
        </p>
      </div>

      <div className="skills-category-grid">
        {skillsData.categories.map((cat) => (
          <article key={cat.name} className="skill-cat-card">
            <div className="skill-cat-header">
              <span
                className="skill-cat-dot"
                style={{ backgroundColor: cat.accent }}
                aria-hidden="true"
              />
              <h3 className="card-title">{cat.name}</h3>
            </div>
            <div className="skill-pill-wrap">
              {cat.items.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="tools-grid" aria-label="Core tools">
        {skillsData.tools.map((tool) => (
          <div
            key={tool.name}
            className="tool-pill-card"
            style={{ backgroundColor: tool.bg, color: tool.color }}
          >
            <span className="tool-pill-label">{tool.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
