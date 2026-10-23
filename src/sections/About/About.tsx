import React from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './About.module.css';

export const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className="container">
        <h2 id="about-heading" className={styles.sectionTitle}>
          {t.about.title}
        </h2>

        <div className={styles.grid}>
          {/* Left Column: Biography, Research Highlight & Education */}
          <div className={styles.leftCol}>
            <div className={styles.bioWrapper}>
              {t.about.bioParagraphs.map((paragraph, index) => (
                <p key={index} className={styles.bioParagraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* TÜBİTAK 2209-A Research Highlight Card */}
            <div className={styles.researchCard}>
              <div className={styles.researchHeader}>
                <h3 className={styles.researchTitle}>
                  <svg
                    className={styles.researchIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 3H15M10 9H14M10 3V8.5L5.5 17C4.8 18.2 5.7 20 7.2 20H16.8C18.3 20 19.2 18.2 18.5 17L14 8.5V3"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{t.about.research.title}</span>
                </h3>
                <span className={styles.researchBadge}>{t.about.research.badge}</span>
              </div>
              <p className={styles.researchText}>{t.about.research.description}</p>
            </div>

            {/* Education Subsection */}
            <div className={styles.educationCard}>
              <div className={styles.educationHeader}>
                <h3 className={styles.educationTitle}>
                  <svg
                    className={styles.researchIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M22 10V16M2 10L12 5L22 10L12 15L2 10Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6 12V17C6 18.7 8.7 20 12 20C15.3 20 18 17 18 17V12"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>{t.about.education.title}</span>
                </h3>
                <span className={styles.educationDates}>{t.about.education.dates}</span>
              </div>
              <p className={styles.educationDegree}>{t.about.education.degree}</p>
              <p className={styles.educationUniversity}>{t.about.education.university}</p>
              <p className={styles.educationLocation}>{t.about.education.location}</p>
            </div>
          </div>

          {/* Right Column: Categorized Skills & Interests Panel */}
          <div className={styles.skillsPanel}>
            {/* Core Technologies */}
            <div className={styles.skillCategory}>
              <h3 className={styles.categoryTitle}>
                <span className={`${styles.categoryTitleDot} ${styles.coreDot}`} aria-hidden="true" />
                <span>{t.about.skills.coreTitle}</span>
              </h3>
              <ul className={styles.tagList} aria-label={t.about.skills.coreTitle}>
                {t.about.skills.coreItems.map((tech) => (
                  <li key={tech} className={`${styles.tag} ${styles.coreTag}`}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Currently Learning */}
            <div className={styles.skillCategory}>
              <h3 className={styles.categoryTitle}>
                <span className={`${styles.categoryTitleDot} ${styles.learningDot}`} aria-hidden="true" />
                <span>{t.about.skills.learningTitle}</span>
              </h3>
              <ul className={styles.tagList} aria-label={t.about.skills.learningTitle}>
                {t.about.skills.learningItems.map((tech) => (
                  <li key={tech} className={`${styles.tag} ${styles.learningTag}`}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Interests */}
            <div className={styles.skillCategory}>
              <h3 className={styles.categoryTitle}>
                <span className={`${styles.categoryTitleDot} ${styles.interestsDot}`} aria-hidden="true" />
                <span>{t.about.skills.interestsTitle}</span>
              </h3>
              <ul className={styles.tagList} aria-label={t.about.skills.interestsTitle}>
                {t.about.skills.interestsItems.map((interest) => (
                  <li key={interest} className={`${styles.tag} ${styles.interestTag}`}>
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
