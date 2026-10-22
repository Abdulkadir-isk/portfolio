import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './Hero.module.css';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  const greeting = t.hero.greetingTemplate.replace('{name}', portfolioData.name);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroAmbient} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            <span className={styles.badgeText}>{t.hero.availability}</span>
          </div>

          <h1 className={styles.title}>{greeting}</h1>
          <span className={styles.role}>{t.hero.role}</span>
          <p className={styles.intro}>{t.hero.intro}</p>
        </div>

        <div className={styles.artContainer}>
          <div className={styles.artWrapper}>
            <div className={styles.artBackdropGlow} aria-hidden="true" />
            <svg
              className={styles.artSvg}
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="purpleRibbon1" x1="60" y1="60" x2="340" y2="340" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#A78BFA" stopOpacity="0.85" />
                  <stop offset="70%" stopColor="#7C3AED" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.9" />
                </linearGradient>

                <linearGradient id="purpleRibbon2" x1="340" y1="60" x2="60" y2="340" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#EDE9FE" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#A78BFA" stopOpacity="0.8" />
                  <stop offset="80%" stopColor="#6D28D9" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#2E1065" stopOpacity="0.95" />
                </linearGradient>

                <linearGradient id="highlightGlow" x1="120" y1="80" x2="280" y2="320" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#DDD6FE" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </linearGradient>

                <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Back ambient ribbon loops */}
              <path
                d="M130 110 C80 160, 70 240, 120 290 C170 340, 240 330, 290 280 C340 230, 330 150, 275 115"
                stroke="url(#purpleRibbon2)"
                strokeWidth="38"
                strokeLinecap="round"
                opacity="0.6"
              />

              {/* Main interlocking twisted knot geometry */}
              <path
                d="M200 65 C260 65, 325 115, 330 185 C335 255, 275 325, 205 330 C135 335, 75 275, 70 205 C65 140, 125 75, 195 70"
                stroke="url(#purpleRibbon1)"
                strokeWidth="42"
                strokeLinecap="round"
                filter="url(#softGlow)"
              />

              {/* Secondary interlocking loop */}
              <path
                d="M140 135 C170 90, 235 90, 275 130 C315 170, 315 235, 270 275 C225 315, 160 305, 125 265 C95 230, 105 170, 150 140"
                stroke="url(#purpleRibbon2)"
                strokeWidth="34"
                strokeLinecap="round"
              />

              {/* Inner core loop */}
              <circle
                cx="200"
                cy="200"
                r="56"
                stroke="url(#purpleRibbon1)"
                strokeWidth="28"
                strokeDasharray="140 35"
                opacity="0.85"
              />

              {/* Specular highlights along curved surfaces */}
              <path
                d="M195 72 C255 72, 315 120, 320 180"
                stroke="url(#highlightGlow)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M145 142 C175 105, 230 105, 265 140"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M130 270 C165 305, 220 310, 265 275"
                stroke="url(#highlightGlow)"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
