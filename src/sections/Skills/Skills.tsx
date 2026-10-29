import React, { useState, useRef } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { TechIcon, type TechKey } from '../../components/TechIcon/TechIcon';
import styles from './Skills.module.css';

interface TechItem {
  id: TechKey;
  name: string;
}

const TECH_ITEMS: TechItem[] = [
  { id: 'python', name: 'Python' },
  { id: 'java', name: 'Java' },
  { id: 'kotlin', name: 'Kotlin' },
  { id: 'react', name: 'React' },
  { id: 'sql', name: 'SQL' },
];

export const Skills: React.FC = () => {
  const { t } = useLanguage();
  const [selectedTech, setSelectedTech] = useState<TechKey>('python');
  const tabRefs = useRef<Partial<Record<TechKey, HTMLButtonElement | null>>>({});

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const count = TECH_ITEMS.length;
    let nextIdx: number | null = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIdx = (index + 1) % count;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIdx = (index - 1 + count) % count;
    }

    if (nextIdx !== null) {
      const nextTech = TECH_ITEMS[nextIdx].id;
      setSelectedTech(nextTech);
      tabRefs.current[nextTech]?.focus();
    }
  };

  const activeDetail = t.skillsSection.items[selectedTech];
  const activeTechObj = TECH_ITEMS.find((item) => item.id === selectedTech) || TECH_ITEMS[0];

  return (
    <section id="skills" className={styles.skillsSection} aria-labelledby="skills-heading">
      <div className="container">
        <div className={styles.headerRow} data-reveal-step="1">
          <div className={styles.preTitle}>{t.skillsSection.preTitle}</div>
          <h2 id="skills-heading" className={styles.sectionTitle}>
            {t.skillsSection.title}
          </h2>
          <p className={styles.sectionSubtitle}>
            {t.skillsSection.subtitle}
          </p>
        </div>

        <div className={styles.layoutGrid}>
          {/* Left: Technology Button Grid */}
          <div
            className={styles.techGrid}
            role="tablist"
            aria-label={t.skillsSection.listAriaLabel}
            data-reveal-step="2"
          >
            {TECH_ITEMS.map((tech, idx) => {
              const isSelected = selectedTech === tech.id;
              return (
                <button
                  key={tech.id}
                  ref={(el) => {
                    tabRefs.current[tech.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tech.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tech.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`${styles.techBtn} ${isSelected ? styles.activeTech : ''}`}
                  onClick={() => setSelectedTech(tech.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <span className={styles.techIconSvg}>
                    <TechIcon tech={tech.id} uid={`grid-${tech.id}`} />
                  </span>
                  <span className={styles.techLabel}>{tech.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Card Panel */}
          <div
            className={styles.detailPanel}
            id={`panel-${selectedTech}`}
            role="tabpanel"
            aria-labelledby={`tab-${selectedTech}`}
            data-reveal-step="3"
          >
            <article key={selectedTech} className={styles.detailCard}>
              <div className={styles.cardTopRow}>
                <span className={styles.cardIndexNumber}>{activeDetail.number}</span>
                <span className={styles.badgeCategory}>
                  {activeDetail.category}
                </span>
              </div>

              <div className={styles.cardTitleGroup}>
                <div className={styles.categoryIconBox} aria-hidden="true">
                  <TechIcon tech={activeTechObj.id} uid={`card-${activeTechObj.id}`} />
                </div>
                <h3 className={styles.cardMainTitle}>
                  {activeDetail.title}
                </h3>
              </div>

              <p className={styles.cardDescription}>
                {activeDetail.description}
              </p>

              <div className={styles.tagsRow} aria-label={t.skillsSection.tagsAriaLabel}>
                {activeDetail.tags.map((tag) => (
                  <span key={tag} className={styles.tagPill}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
