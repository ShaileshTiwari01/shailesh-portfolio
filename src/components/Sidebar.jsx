import React from 'react';
import {
  Home,
  User,
  Layers,
  Briefcase,
  Compass,
  GraduationCap,
  Sparkles,
  Award,
  Mail,
  Linkedin,
  Instagram,
  Github,
  Twitter,
  BookOpen,
  Globe,
  X,
} from 'lucide-react';

const NAV_ICONS = {
  Home,
  User,
  Layers,
  Briefcase,
  Compass,
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  Mail,
};

const SOCIAL_ICONS = {
  Linkedin,
  Instagram,
  Github,
  Twitter,
  BookOpen,
  Globe,
};

export default function Sidebar({
  navItems,
  activeSection,
  drawerOpen,
  onCloseDrawer,
  onNavigate,
  contact,
}) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={onCloseDrawer}
      />

      <aside
        id="sidebar-drawer"
        className={`sidebar-column ${drawerOpen ? 'is-open' : ''}`}
        aria-label="Primary portfolio navigation"
      >
        <div className="drawer-close-row">
          <span>Menu</span>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close navigation menu"
            onClick={onCloseDrawer}
          >
            <X size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>

        {/* Card 1: Vertical Navigation */}
        <div className="sidebar-card">
          <nav>
            <ul className="sidebar-nav">
              {navItems.map((item) => {
                const Icon = NAV_ICONS[item.icon] || Home;
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`sidebar-nav-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => onNavigate(item.id)}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Card 2: Phone, Location & Verified Social Icons */}
        <div className="sidebar-card">
          <div className="sidebar-meta-group">
            <div className="sidebar-meta-item">
              <span className="sidebar-meta-label">Phone / WhatsApp</span>
              <a
                className="sidebar-meta-value"
                href={`tel:${contact.phoneHref}`}
              >
                {contact.phone}
              </a>
            </div>

            <div className="sidebar-meta-item">
              <span className="sidebar-meta-label">Location</span>
              <span className="sidebar-meta-value">{contact.location}</span>
            </div>

            <div className="sidebar-meta-item">
              <span className="sidebar-meta-label">Open To</span>
              <span className="sidebar-meta-value" style={{ fontSize: '0.88rem' }}>
                PM Internships, Full-Time Roles &amp; Projects
              </span>
            </div>
          </div>

          <div className="social-row" aria-label="Social links">
            {contact.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.icon] || Globe;
              return (
                <a
                  key={social.key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title={social.label}
                  aria-label={social.label}
                >
                  <Icon size={17} strokeWidth={2} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
