import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={20} strokeWidth={2.4} aria-hidden="true" />
        </button>

        <span className="section-eyebrow">{project.category}</span>
        <h3 id="project-modal-title" className="heading-section">
          {project.title}
        </h3>
        <p className="body-muted" style={{ marginTop: 12 }}>
          {project.shortDesc}
        </p>

        {project.screenshot && (
          <div
            style={{
              marginTop: 22,
              borderRadius: 16,
              overflow: 'hidden',
              border: '2px dashed var(--primary-color)',
            }}
          >
            <img src={project.screenshot} alt={`${project.title} preview`} />
          </div>
        )}

        <div className="modal-meta-grid">
          <div>
            <span className="sidebar-meta-label">Status</span>
            <p style={{ marginTop: 4, fontWeight: 600 }}>{project.status}</p>
          </div>
          <div>
            <span className="sidebar-meta-label">Tools Used</span>
            <p style={{ marginTop: 4, fontWeight: 600 }}>
              {project.tools.join(', ')}
            </p>
          </div>
          <div>
            <span className="sidebar-meta-label">Problem Statement</span>
            <p className="body-muted" style={{ marginTop: 4, fontSize: '0.92rem' }}>
              {project.problem}
            </p>
          </div>
          <div>
            <span className="sidebar-meta-label">My Contribution</span>
            <p className="body-muted" style={{ marginTop: 4, fontSize: '0.92rem' }}>
              {project.contribution}
            </p>
          </div>
          <div>
            <span className="sidebar-meta-label">Process</span>
            <p className="body-muted" style={{ marginTop: 4, fontSize: '0.92rem' }}>
              {project.process}
            </p>
          </div>
          <div>
            <span className="sidebar-meta-label">Results & Learnings</span>
            <p className="body-muted" style={{ marginTop: 4, fontSize: '0.92rem' }}>
              {project.outcomes}
            </p>
          </div>
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="hero-cta-row" style={{ marginTop: 20 }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arya-btn arya-btn-primary"
              >
                {project.liveUrlLabel || 'Visit Project'}
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arya-btn"
              >
                Repository
                <Github size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
