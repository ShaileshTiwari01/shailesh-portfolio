import React from 'react';
import { siteConfig } from '../data/siteConfig.js';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>{`© ${year} ${siteConfig.brandName}. Built with care.`}</p>
      <div className="footer-links">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          Home
        </a>
        <a
          href="#portfolio"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('portfolio');
          }}
        >
          Projects
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
        >
          Contact
        </a>
      </div>
    </footer>
  );
}
