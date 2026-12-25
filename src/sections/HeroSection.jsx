import React from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { heroData } from '../data/portfolioData.js';
import { siteConfig } from '../data/siteConfig.js';
import TypingBadge from '../components/TypingBadge.jsx';

export default function HeroSection({ onNavigate }) {
  return (
    <section id="home" className="section-card">
      <div className="hero-grid">
        <div>
          <p className="hi-there">
            <span>{heroData.greeting}</span>
            <span className="wave-hand" aria-hidden="true">👋</span>
            {heroData.headlinePending && (
              <span className="pending-tag">Draft — awaiting approval</span>
            )}
          </p>

          <h1 className="heading-xl">{heroData.headline}</h1>

          <p className="hero-subline">{heroData.positioning}</p>

          <p className="body-muted hero-intro">{heroData.intro}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="arya-btn arya-btn-primary"
              onClick={() => onNavigate('portfolio')}
            >
              Explore My Work
              <ArrowDownRight size={18} strokeWidth={2.4} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="arya-btn"
              onClick={() => onNavigate('contact')}
            >
              Let’s Connect
              <Mail size={17} strokeWidth={2.3} aria-hidden="true" />
            </button>

            {siteConfig.resumeApproved && siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                download
                className="arya-btn"
              >
                Download Resume
                <Download size={17} strokeWidth={2.3} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-portrait-frame">
            {heroData.profileImage ? (
              <img
                src={heroData.profileImage}
                alt="Shailesh Tiwari"
                className="hero-portrait-img"
              />
            ) : (
              <div className="hero-monogram-placeholder">
                <span className="hero-monogram-letters" aria-hidden="true">
                  {siteConfig.brandMonogram}
                </span>
                <span className="hero-monogram-note">Photo pending upload</span>
              </div>
            )}
          </div>

          <TypingBadge phrases={heroData.typingPhrases} />
        </div>
      </div>
    </section>
  );
}
