import React, { useEffect, useMemo, useState } from 'react';
import { siteConfig } from './data/siteConfig.js';
import { heroData, contactData } from './data/portfolioData.js';
import { useActiveSection } from './utils/useActiveSection.js';

import BackgroundSlider from './components/BackgroundSlider.jsx';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

import HeroSection from './sections/HeroSection.jsx';
import AboutSection from './sections/AboutSection.jsx';
import FocusSection from './sections/FocusSection.jsx';
import ProjectsSection from './sections/ProjectsSection.jsx';
import ExperienceSection from './sections/ExperienceSection.jsx';
import EducationSection from './sections/EducationSection.jsx';
import SkillsSection from './sections/SkillsSection.jsx';
import WritingSection from './sections/WritingSection.jsx';
import AchievementsSection from './sections/AchievementsSection.jsx';
import ContactSection from './sections/ContactSection.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('st-portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visibleNavItems = useMemo(
    () =>
      siteConfig.navItems.filter(
        (item) => !item.flag || siteConfig.features[item.flag]
      ),
    []
  );

  const sectionIds = useMemo(
    () => visibleNavItems.map((item) => item.id),
    [visibleNavItems]
  );

  const [activeSection, setActiveSection] = useActiveSection(sectionIds);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    try {
      localStorage.setItem('st-portfolio-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [darkMode]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1199) {
        setDrawerOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    setDrawerOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <BackgroundSlider slides={heroData.backgroundSlides} />

      <div className="site-shell">
        <Header
          drawerOpen={drawerOpen}
          onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
          onNavigate={handleNavigate}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
        />

        <div className="layout-grid">
          <Sidebar
            navItems={visibleNavItems}
            activeSection={activeSection}
            drawerOpen={drawerOpen}
            onCloseDrawer={() => setDrawerOpen(false)}
            onNavigate={handleNavigate}
            contact={contactData}
          />

          <main className="content-column">
            <HeroSection onNavigate={handleNavigate} />
            <AboutSection />
            {siteConfig.features.focusAreas && <FocusSection />}
            <ProjectsSection />
            <ExperienceSection />
            <EducationSection />
            <SkillsSection />
            {siteConfig.features.writing && <WritingSection />}
            {siteConfig.features.achievements && <AchievementsSection />}
            <ContactSection />
            <Footer onNavigate={handleNavigate} />
          </main>
        </div>
      </div>

      <ThemeToggle
        darkMode={darkMode}
        onToggle={() => setDarkMode((prev) => !prev)}
      />
      <ScrollToTop onClick={() => handleNavigate('home')} />
    </>
  );
}
