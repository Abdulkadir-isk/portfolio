import React, { useState, useCallback, useRef } from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './Projects.module.css';

export const Projects: React.FC = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const projects = portfolioData.projects;
  const total = projects.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const diffX = touchStartXRef.current - e.changedTouches[0].clientX;
    const diffY = touchStartYRef.current - e.changedTouches[0].clientY;
    // Only trigger horizontal slide switch when horizontal gesture dominates vertical scroll
    if (Math.abs(diffX) > 44 && Math.abs(diffX) > Math.abs(diffY) * 1.2) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const allProjectsTarget = portfolioData.allProjectsUrl || portfolioData.githubUrl;

  return (
    <section
      id="projects"
      className={styles.projects}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className={styles.headerRow} data-reveal-step="1">
          <div>
            <div className={styles.preTitle}>{t.nav.projects}</div>
            <h2 id="projects-heading" className={styles.sectionTitle}>
              {t.projects.title}
            </h2>
          </div>

          {allProjectsTarget ? (
            <a
              href={allProjectsTarget}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.allProjectsLink}
            >
              <span>{t.projects.allProjects}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span
              className={styles.allProjectsDisabled}
              aria-disabled="true"
              title={t.projects.allProjectsDisabledTooltip}
            >
              <span>{t.projects.allProjects}</span>
              <span aria-hidden="true">↗</span>
            </span>
          )}
        </div>

        {/* Showcase Stage Presentation */}
        <div
          className={styles.stageWrapper}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.stageDeck} data-reveal-step="2">
            {projects.map((project, idx) => {
              const isPortfolio = project.id === 'portfolio-website';
              const localizedItem = isPortfolio
                ? t.projects.items.portfolio
                : t.projects.items.tubitak;
              const isActive = idx === activeIndex;
              const offset = idx - activeIndex;

              let positionClass = styles.slideHidden;
              if (offset === 0) {
                positionClass = styles.slideActive;
              } else if (offset === -1) {
                positionClass = styles.slidePrev;
              } else if (offset === 1) {
                positionClass = styles.slideNext;
              }

              return (
                <article
                  key={project.id}
                  className={`${styles.stageCard} ${positionClass}`}
                  aria-hidden={!isActive}
                  aria-live={isActive ? 'polite' : undefined}
                  onClick={!isActive ? () => setActiveIndex(idx) : undefined}
                >
                  {/* Mockup Preview Area */}
                  <div className={styles.previewContainer}>
                    {isPortfolio ? (
                      <svg
                        className={styles.previewSvg}
                        viewBox="0 0 480 270"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <rect width="480" height="270" fill="#111111" />
                        <rect x="18" y="14" width="444" height="242" rx="10" fill="#181818" stroke="rgba(243,245,249,0.12)" strokeWidth="1.2" />
                        <line x1="18" y1="46" x2="462" y2="46" stroke="rgba(243,245,249,0.10)" strokeWidth="1.2" />
                        <circle cx="34" cy="30" r="4" fill="#555" />
                        <circle cx="48" cy="30" r="4" fill="#777" />
                        <circle cx="62" cy="30" r="4" fill="#BA2D0B" />
                        <rect x="84" y="21" width="120" height="18" rx="4" fill="#242424" />
                        <rect x="94" y="27" width="60" height="6" rx="3" fill="#BA2D0B" fillOpacity="0.85" />
                        <circle cx="64" cy="94" r="22" fill="#242424" stroke="#BA2D0B" strokeWidth="1.5" />
                        <text x="64" y="99" fill="#F3F5F9" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">AI</text>
                        <rect x="100" y="80" width="140" height="11" rx="4" fill="#F3F5F9" fillOpacity="0.95" />
                        <rect x="100" y="98" width="180" height="8" rx="4" fill="#BA2D0B" fillOpacity="0.8" />
                        <rect x="100" y="112" width="220" height="6" rx="3" fill="#B8BDD0" fillOpacity="0.5" />
                        <rect x="32" y="136" width="416" height="106" rx="8" fill="#141414" stroke="rgba(243,245,249,0.08)" strokeWidth="1" />
                        <rect x="48" y="152" width="60" height="7" rx="3" fill="#2DD4BF" fillOpacity="0.9" />
                        <rect x="114" y="152" width="90" height="7" rx="3" fill="#F3F5F9" fillOpacity="0.75" />
                        <rect x="210" y="152" width="40" height="7" rx="3" fill="#BA2D0B" fillOpacity="0.8" />
                        <rect x="64" y="167" width="120" height="6" rx="3" fill="#B8BDD0" fillOpacity="0.55" />
                        <rect x="190" y="167" width="80" height="6" rx="3" fill="#2DD4BF" fillOpacity="0.7" />
                        <rect x="64" y="181" width="140" height="6" rx="3" fill="#F3F5F9" fillOpacity="0.75" />
                        <rect x="210" y="181" width="60" height="6" rx="3" fill="#BA2D0B" fillOpacity="0.6" />
                        <rect x="48" y="204" width="52" height="18" rx="4" fill="#202020" stroke="rgba(243,245,249,0.1)" strokeWidth="1" />
                        <rect x="56" y="210" width="36" height="6" rx="3" fill="#2DD4BF" fillOpacity="0.85" />
                        <rect x="106" y="204" width="68" height="18" rx="4" fill="#202020" stroke="rgba(243,245,249,0.1)" strokeWidth="1" />
                        <rect x="114" y="210" width="52" height="6" rx="3" fill="#BA2D0B" fillOpacity="0.85" />
                      </svg>
                    ) : (
                      <svg
                        className={styles.previewSvg}
                        viewBox="0 0 480 270"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <rect width="480" height="270" fill="#111111" />
                        <rect x="18" y="14" width="444" height="242" rx="10" fill="#181818" stroke="rgba(243,245,249,0.12)" strokeWidth="1.2" />
                        <line x1="18" y1="46" x2="462" y2="46" stroke="rgba(243,245,249,0.10)" strokeWidth="1.2" />
                        <circle cx="34" cy="30" r="4" fill="#555" />
                        <circle cx="48" cy="30" r="4" fill="#777" />
                        <circle cx="62" cy="30" r="4" fill="#2DD4BF" />
                        <rect x="84" y="21" width="130" height="18" rx="4" fill="#242424" />
                        <text x="94" y="34" fill="#2DD4BF" fontSize="10" fontWeight="600" fontFamily="sans-serif">TÜBİTAK 2209-A</text>
                        <g opacity="0.85">
                          <line x1="120" y1="100" x2="240" y2="80" stroke="rgba(186,45,11,0.4)" strokeWidth="1.5" />
                          <line x1="120" y1="100" x2="240" y2="140" stroke="rgba(45,212,191,0.3)" strokeWidth="1.5" />
                          <line x1="120" y1="160" x2="240" y2="140" stroke="rgba(186,45,11,0.4)" strokeWidth="1.5" />
                          <line x1="120" y1="160" x2="240" y2="200" stroke="rgba(45,212,191,0.3)" strokeWidth="1.5" />
                          <line x1="240" y1="80" x2="360" y2="130" stroke="rgba(186,45,11,0.5)" strokeWidth="1.5" />
                          <line x1="240" y1="140" x2="360" y2="130" stroke="rgba(45,212,191,0.5)" strokeWidth="1.5" />
                          <line x1="240" y1="200" x2="360" y2="130" stroke="rgba(186,45,11,0.5)" strokeWidth="1.5" />
                          <circle cx="120" cy="100" r="10" fill="#242424" stroke="#BA2D0B" strokeWidth="2" />
                          <circle cx="120" cy="160" r="10" fill="#242424" stroke="#BA2D0B" strokeWidth="2" />
                          <circle cx="240" cy="80" r="12" fill="#242424" stroke="#2DD4BF" strokeWidth="2" />
                          <circle cx="240" cy="140" r="12" fill="#242424" stroke="#F3F5F9" strokeWidth="2" />
                          <circle cx="240" cy="200" r="12" fill="#242424" stroke="#2DD4BF" strokeWidth="2" />
                          <circle cx="360" cy="130" r="14" fill="#242424" stroke="#BA2D0B" strokeWidth="2.5" />
                        </g>
                      </svg>
                    )}
                  </div>

                  {/* Card Details Area */}
                  <div className={styles.cardContent}>
                    <div className={styles.cardHeader}>
                      <span className={styles.statusPill}>
                        <span
                          className={styles.statusDot}
                          style={{
                            backgroundColor: isPortfolio ? '#2DD4BF' : '#BA2D0B',
                          }}
                        />
                        {localizedItem.statusBadge}
                      </span>
                      <span className={styles.projectIndex}>
                        {idx + 1} / {total}
                      </span>
                    </div>

                    <h3 className={styles.cardTitle}>{localizedItem.title}</h3>
                    <p className={styles.cardDesc}>{localizedItem.description}</p>

                    <ul className={styles.techList} aria-label={t.projects.technologiesAria}>
                      {(localizedItem.technologies || project.technologies).map((tech) => (
                        <li key={tech} className={styles.techBadge}>
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className={styles.cardActions}>
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.actionBtn}
                          tabIndex={isActive ? 0 : -1}
                        >
                          <span>
                            {isPortfolio
                              ? t.projects.items.portfolio.viewButton
                              : t.projects.viewProject}
                          </span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span
                          className={styles.actionDisabled}
                          aria-disabled="true"
                          title={t.projects.viewProjectDisabledTooltip}
                        >
                          <span>{t.projects.viewProject}</span>
                          <span aria-hidden="true">—</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Controlled Slider Navigation */}
          <div className={styles.controlsRow} data-reveal-step="3">
            <button
              type="button"
              className={styles.navArrowBtn}
              onClick={handlePrev}
              aria-label={t.projects.prevProjectAria}
            >
              ‹
            </button>

            <div className={styles.dotsList} role="tablist" aria-label={t.projects.slidesAria}>
              {projects.map((p, idx) => {
                const isPortfolio = p.id === 'portfolio-website';
                const itemTitle = isPortfolio
                  ? t.projects.items.portfolio.title
                  : t.projects.items.tubitak.title;
                const dotAria = t.projects.slideItemAriaTemplate
                  .replace('{index}', String(idx + 1))
                  .replace('{title}', itemTitle);

                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`${styles.dotBtn} ${idx === activeIndex ? styles.activeDot : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={dotAria}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className={styles.navArrowBtn}
              onClick={handleNext}
              aria-label={t.projects.nextProjectAria}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
