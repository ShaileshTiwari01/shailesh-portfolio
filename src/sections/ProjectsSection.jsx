import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projectCategories, projectsData } from '../data/portfolioData.js';
import ProjectModal from '../components/ProjectModal.jsx';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('Show All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Show All') return projectsData;
    return projectsData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="portfolio" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Featured Projects</span>
        <h2 className="heading-section">Selected Product &amp; Builder Work</h2>
        <p className="body-muted">
          Select any card to explore the product breakdown, tools, learnings,
          and live links or downloadable case studies.
        </p>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Filter projects">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`filter-tab-btn ${
              activeCategory === category ? 'is-active' : ''
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects-masonry">
        {filteredProjects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className="project-card"
            onClick={() => setSelectedProject(project)}
          >
            <div
              className={`project-thumb ${
                project.ratio === 'square' ? 'ratio-square' : 'ratio-landscape'
              }`}
            >
              {project.screenshot ? (
                <img src={project.screenshot} alt={project.title} />
              ) : (
                <div
                  className="project-thumb-placeholder"
                  style={{ background: project.accentBg }}
                >
                  <span className="project-thumb-index">
                    0{index + 1} · {project.category}
                  </span>
                  <span className="project-thumb-title">{project.title}</span>
                  <span className="project-thumb-note">
                    Preview coming soon · {project.status}
                  </span>
                </div>
              )}
            </div>

            <div className="project-card-meta">
              <div>
                <h3 className="card-title">{project.title}</h3>
                <p className="project-category">{project.category}</p>
              </div>
              <span className="project-open-icon" aria-hidden="true">
                <ArrowUpRight size={17} strokeWidth={2.2} />
              </span>
            </div>
          </button>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
