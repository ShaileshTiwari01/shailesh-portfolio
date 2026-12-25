import React from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { siteConfig } from '../data/siteConfig.js';

export default function Header({
  drawerOpen,
  onToggleDrawer,
  onNavigate,
  darkMode,
  onToggleTheme,
}) {
  return (
    <header className="site-header" id="mainHeader">
      <div className="header-card">
        <a
          href="#home"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <span className="brand-monogram" aria-hidden="true">
            {siteConfig.brandMonogram}
          </span>
          <span className="brand-text">
            <span className="brand-name">{siteConfig.brandName}</span>
            <span className="brand-role">{siteConfig.brandRole}</span>
          </span>
        </a>

        <div className="header-actions">
          <button
            type="button"
            className="header-theme-btn"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? (
              <Sun size={19} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Moon size={19} strokeWidth={2.2} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="arya-btn header-hire-btn"
            onClick={() => onNavigate('contact')}
          >
            Let’s Connect
            <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="menu-toggle-btn"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="sidebar-drawer"
            onClick={onToggleDrawer}
          >
            <span className={`hamburger ${drawerOpen ? 'is-active' : ''}`}>
              <span className="line" />
              <span className="line" />
              <span className="line" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
