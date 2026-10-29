import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './Landing.module.css';

/**
 * Set a public asset path (e.g. '/landing-portrait.jpg') when a dedicated
 * landing visual is ready; while null, renders the dark graphite placeholder frame.
 */
const LANDING_VISUAL_SRC: string | null = null;

export const Landing: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className={styles.landing}
      aria-label={t.landing.sectionAria}
    >
      <div className={styles.ambientLight} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.identityColumn}>
          <span className={styles.accentBar} aria-hidden="true" />
          <h1 className={styles.nameHeading}>{portfolioData.name}</h1>

          <a
            href="#intro"
            className={styles.enterCta}
            aria-label={t.landing.enterPortfolioAria}
          >
            <span>{t.landing.enterPortfolio}</span>
            <span className={styles.enterArrow} aria-hidden="true">
              ↓
            </span>
          </a>
        </div>

        <div className={styles.visualColumn}>
          <div className={styles.frameOuter}>
            <div className={styles.frameFocusGlow} aria-hidden="true" />
            <div
              className={styles.visualFrame}
              role={LANDING_VISUAL_SRC ? undefined : 'img'}
              aria-label={
                LANDING_VISUAL_SRC ? undefined : t.landing.visualPlaceholderAria
              }
            >
              {LANDING_VISUAL_SRC ? (
                <img
                  src={LANDING_VISUAL_SRC}
                  alt={portfolioData.name}
                  className={styles.visualImage}
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div className={styles.placeholderSurface} aria-hidden="true">
                  <div className={styles.placeholderInnerRim} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
